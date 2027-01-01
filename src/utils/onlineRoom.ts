import Peer, { type DataConnection } from 'peerjs';
import type { ActiveGameSession } from '../types/game';

/**
 * Cross-Network Real-Time Online Multiplayer (WebRTC DataChannel via PeerJS).
 * Works across DIFFERENT Wi-Fi networks, 4G/5G cellular, cities, and countries
 * with ZERO backend server — just share the invite link (#room=XXXXXX) or 6-char room code!
 */

const PEER_PREFIX = 'shamtrivia-v1-';
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const ICE_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
  ],
};

export type RoomRole = 'offline' | 'host' | 'guest';

export interface LiveSyncState {
  blurStep: number;
  paused: boolean;
  stealMode: boolean;
  stealLeft: number;
  elapsed: number;
  notice: { text: string; team?: 0 | 1 } | null;
  buzz: { team: 0 | 1; by: string; at: number } | null;
  allowGuestControl: boolean;
}

export interface RoomPeerInfo {
  id: string;
  name: string;
  team: 0 | 1 | 'spectator';
}

export interface OnlineRoomSnapshot {
  role: RoomRole;
  status: 'idle' | 'connecting' | 'connected' | 'error';
  code: string;
  error: string | null;
  peers: RoomPeerInfo[];
  guestTeam: 0 | 1 | 'spectator';
  allowGuestControl: boolean;
}

export type RemoteAction =
  | { type: 'pick_tile'; tileId: string }
  | { type: 'reveal' }
  | { type: 'blur_clear' }
  | { type: 'buzz'; team: 0 | 1; by: string }
  | { type: 'award'; winner: 0 | 1 | 'none' }
  | { type: 'steal' }
  | { type: 'toggle_pause' };

type WireMessage =
  | { kind: 'hello'; name: string; team: 0 | 1 | 'spectator' }
  | { kind: 'state'; session: ActiveGameSession; live: LiveSyncState; peers: RoomPeerInfo[] }
  | { kind: 'action'; action: RemoteAction }
  | { kind: 'ping' };

export function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  const fromUrl = raw.match(/room=([A-Za-z0-9]+)/i)?.[1] || raw;
  return fromUrl.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
}

export function buildInviteUrl(code: string): string {
  const clean = normalizeRoomCode(code);
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#room=${clean}`;
}

export function readRoomCodeFromHash(): string | null {
  const hash = window.location.hash || window.location.search || '';
  const m = hash.match(/room=([A-Za-z0-9]{4,8})/i);
  return m ? m[1].toUpperCase() : null;
}

export function clearRoomCodeFromHash(): void {
  if (window.location.hash.includes('room=')) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

type StateListener = (snap: OnlineRoomSnapshot) => void;
type SyncListener = (session: ActiveGameSession, live: LiveSyncState) => void;
type ActionListener = (action: RemoteAction, fromPeerId: string) => void;

class OnlineRoomManager {
  private peer: Peer | null = null;
  private hostConns = new Map<string, { conn: DataConnection; info: RoomPeerInfo }>();
  private guestConn: DataConnection | null = null;
  private latestSession: ActiveGameSession | null = null;
  private latestLive: LiveSyncState | null = null;
  private pingTimer: number | null = null;

  private snap: OnlineRoomSnapshot = {
    role: 'offline',
    status: 'idle',
    code: '',
    error: null,
    peers: [],
    guestTeam: 1,
    allowGuestControl: true,
  };

  private stateListeners = new Set<StateListener>();
  private syncListeners = new Set<SyncListener>();
  private actionListeners = new Set<ActionListener>();

  getSnapshot(): OnlineRoomSnapshot {
    return this.snap;
  }

  subscribeState(fn: StateListener): () => void {
    this.stateListeners.add(fn);
    fn(this.snap);
    return () => this.stateListeners.delete(fn);
  }

  subscribeSync(fn: SyncListener): () => void {
    this.syncListeners.add(fn);
    return () => this.syncListeners.delete(fn);
  }

  subscribeActions(fn: ActionListener): () => void {
    this.actionListeners.add(fn);
    return () => this.actionListeners.delete(fn);
  }

  private emit(patch: Partial<OnlineRoomSnapshot>) {
    this.snap = { ...this.snap, ...patch };
    this.stateListeners.forEach((fn) => fn(this.snap));
  }

  private peerList(): RoomPeerInfo[] {
    return [...this.hostConns.values()].map((x) => x.info);
  }

  setAllowGuestControl(allow: boolean) {
    this.emit({ allowGuestControl: allow });
    if (this.latestSession && this.latestLive) {
      this.broadcastState(this.latestSession, { ...this.latestLive, allowGuestControl: allow });
    }
  }

  /** Host creates a live online room and returns its 6-char room code. */
  hostRoom(session: ActiveGameSession, live: LiveSyncState, customCode?: string): Promise<string> {
    this.leave();
    const code = customCode ? normalizeRoomCode(customCode) : generateRoomCode();
    this.latestSession = session;
    this.latestLive = { ...live, allowGuestControl: this.snap.allowGuestControl };
    this.emit({ role: 'host', status: 'connecting', code, error: null, peers: [] });

    return new Promise((resolve, reject) => {
      const peer = new Peer(`${PEER_PREFIX}${code}`, { config: ICE_CONFIG, debug: 0 });
      this.peer = peer;
      let settled = false;

      const timeout = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          this.emit({ status: 'error', error: 'تعذّر الاتصال بخادم الغرف — تأكد من الإنترنت وحاول مجدداً.' });
          reject(new Error('timeout'));
        }
      }, 14000);

      peer.on('open', () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        this.emit({ status: 'connected', error: null });
        this.startKeepAlive();
        resolve(code);
      });

      peer.on('connection', (conn) => {
        conn.on('open', () => {
          const info: RoomPeerInfo = { id: conn.peer, name: 'ضيف', team: 1 };
          this.hostConns.set(conn.peer, { conn, info });
          this.emit({ peers: this.peerList() });
          if (this.latestSession && this.latestLive) {
            this.sendSafe(conn, {
              kind: 'state',
              session: this.latestSession,
              live: this.latestLive,
              peers: this.peerList(),
            });
          }
        });

        conn.on('data', (raw) => {
          const msg = raw as WireMessage;
          if (!msg || typeof msg !== 'object') return;
          if (msg.kind === 'hello') {
            const entry = this.hostConns.get(conn.peer);
            if (entry) {
              entry.info = { id: conn.peer, name: msg.name.slice(0, 24) || 'ضيف', team: msg.team };
              this.emit({ peers: this.peerList() });
              if (this.latestSession && this.latestLive) {
                this.broadcastState(this.latestSession, this.latestLive);
              }
            }
          } else if (msg.kind === 'action') {
            this.actionListeners.forEach((fn) => fn(msg.action, conn.peer));
          }
        });

        const drop = () => {
          this.hostConns.delete(conn.peer);
          this.emit({ peers: this.peerList() });
        };
        conn.on('close', drop);
        conn.on('error', drop);
      });

      peer.on('error', (err) => {
        const msg =
          err.type === 'unavailable-id'
            ? 'هذا الكود مستخدم حالياً، جرّب إنشاء غرفة جديدة.'
            : 'تعذّر الاتصال بخادم الغرف — تأكد من الإنترنت وحاول مجدداً.';
        if (!settled) {
          settled = true;
          window.clearTimeout(timeout);
          this.emit({ status: 'error', error: msg });
          reject(err);
        } else {
          this.emit({ error: msg });
        }
      });
    });
  }

  /** Guest joins an existing Host room across any network using its 6-char room code. */
  joinRoom(rawCode: string, guestName: string, team: 0 | 1 | 'spectator' = 1): Promise<void> {
    this.leave();
    const code = normalizeRoomCode(rawCode);
    if (code.length < 4) {
      this.emit({ status: 'error', error: 'أدخل كود الغرفة الصحيح (6 أحرف/أرقام).' });
      return Promise.reject(new Error('invalid code'));
    }

    this.emit({ role: 'guest', status: 'connecting', code, error: null, guestTeam: team, peers: [] });

    return new Promise((resolve, reject) => {
      const peer = new Peer({ config: ICE_CONFIG, debug: 0 });
      this.peer = peer;
      let settled = false;

      const timeout = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          this.emit({ status: 'error', error: 'لم يتم العثور على الغرفة أو انتهت المهلة. تأكد أن المضيف فاتح اللعبة.' });
          this.cleanupPeerOnly();
          reject(new Error('timeout'));
        }
      }, 15000);

      peer.on('open', () => {
        const conn = peer.connect(`${PEER_PREFIX}${code}`, { reliable: true });
        this.guestConn = conn;

        conn.on('open', () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timeout);
          this.emit({ status: 'connected', error: null });
          this.sendSafe(conn, { kind: 'hello', name: guestName.trim() || 'ضيف', team });
          this.startKeepAlive();
          resolve();
        });

        conn.on('data', (raw) => {
          const msg = raw as WireMessage;
          if (!msg || typeof msg !== 'object') return;
          if (msg.kind === 'state') {
            this.latestSession = msg.session;
            this.latestLive = msg.live;
            this.emit({
              peers: msg.peers || [],
              allowGuestControl: msg.live.allowGuestControl,
            });
            this.syncListeners.forEach((fn) => fn(msg.session, msg.live));
          }
        });

        conn.on('close', () => {
          this.emit({ status: 'error', error: 'انقطع الاتصال بغرفة المضيف.' });
        });

        conn.on('error', () => {
          if (!settled) {
            settled = true;
            window.clearTimeout(timeout);
            this.emit({ status: 'error', error: 'تعذّر الاتصال بغرفة المضيف.' });
            reject(new Error('conn-error'));
          }
        });
      });

      peer.on('error', (err) => {
        const msg =
          err.type === 'peer-unavailable'
            ? 'الغرفة غير موجودة أو أغلقها المضيف. تأكد من الكود.'
            : 'تعذّر الاتصال بالإنترنت أو بخادم الغرف.';
        if (!settled) {
          settled = true;
          window.clearTimeout(timeout);
          this.emit({ status: 'error', error: msg });
          reject(err);
        } else {
          this.emit({ error: msg });
        }
      });
    });
  }

  /** Host broadcasts the authoritative game session & live timer/blur/buzz state to all guests. */
  broadcastState(session: ActiveGameSession, live: LiveSyncState) {
    this.latestSession = session;
    this.latestLive = live;
    if (this.snap.role !== 'host' || this.hostConns.size === 0) return;
    const msg: WireMessage = { kind: 'state', session, live, peers: this.peerList() };
    this.hostConns.forEach(({ conn }) => this.sendSafe(conn, msg));
  }

  /** Guest sends an interactive action (Buzz, Pick Tile, Clarify, Reveal) to the Host. */
  sendAction(action: RemoteAction) {
    if (this.snap.role !== 'guest' || !this.guestConn?.open) return;
    this.sendSafe(this.guestConn, { kind: 'action', action });
  }

  private sendSafe(conn: DataConnection, msg: WireMessage) {
    try {
      if (conn.open) conn.send(msg);
    } catch {
      /* ignore transient send error */
    }
  }

  private startKeepAlive() {
    if (this.pingTimer) window.clearInterval(this.pingTimer);
    this.pingTimer = window.setInterval(() => {
      if (this.snap.role === 'host') {
        this.hostConns.forEach(({ conn }) => this.sendSafe(conn, { kind: 'ping' }));
      } else if (this.snap.role === 'guest' && this.guestConn) {
        this.sendSafe(this.guestConn, { kind: 'ping' });
      }
    }, 20000);
  }

  private cleanupPeerOnly() {
    if (this.pingTimer) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    this.hostConns.forEach(({ conn }) => {
      try { conn.close(); } catch { /* noop */ }
    });
    this.hostConns.clear();
    if (this.guestConn) {
      try { this.guestConn.close(); } catch { /* noop */ }
      this.guestConn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch { /* noop */ }
      this.peer = null;
    }
  }

  leave() {
    this.cleanupPeerOnly();
    this.latestSession = null;
    this.latestLive = null;
    this.emit({
      role: 'offline',
      status: 'idle',
      code: '',
      error: null,
      peers: [],
    });
  }
}

export const onlineRoom = new OnlineRoomManager();
