import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { QuestionItem, WordKind } from '../types/game';
import { loadEnglish, saveEnglish } from './storage';

/**
 * English for every question. The texts live in public/english.json, by question id,
 * so a game that already started can switch both ways at any moment.
 */
interface EnglishFile {
  categories: Record<string, string>;
  /** question, answer, and a note for some */
  questions: Record<string, [string, string, string?]>;
  /** the letters of the "backwards words" game */
  backwards: Record<string, string>;
  /** the word and the open letters of "إنسان حيوان جماد نبات" */
  words: Record<string, Array<[string, number[]]>>;
}

type AnyQuestion = Pick<QuestionItem, 'id' | 'question' | 'answer'> &
  Partial<Pick<QuestionItem, 'explanation' | 'quoteText' | 'yearTolerance' | 'isEnglish'>>;

export interface QuestionText {
  question: string;
  answer: string;
  explanation?: string;
  quoteText?: string;
  yearTolerance?: string;
  words?: Array<[string, number[]]>;
  /** Written from left to right */
  ltr: boolean;
}

export const KIND_ENGLISH: Record<WordKind, string> = {
  إنسان: 'Name',
  حيوان: 'Animal',
  جماد: 'Thing',
  نبات: 'Plant',
  بلاد: 'Country',
};

interface EnglishState {
  english: boolean;
  /** The English texts could not be downloaded */
  failed: boolean;
  setEnglish: (on: boolean) => void;
  textOf: (q: AnyQuestion) => QuestionText;
  /** The English name when English is on, otherwise the name as it is */
  nameOf: (id: string, name: string) => string;
}

const arabicText = (q: AnyQuestion): QuestionText => ({
  question: q.question,
  answer: q.answer,
  explanation: q.explanation,
  quoteText: q.quoteText,
  yearTolerance: q.yearTolerance ? `مسموح الفرق: ${q.yearTolerance}` : undefined,
  ltr: Boolean(q.isEnglish),
});

const EnglishContext = createContext<EnglishState>({
  english: false,
  failed: false,
  setEnglish: () => {},
  textOf: arabicText,
  nameOf: (_, name) => name,
});

export const useEnglish = () => useContext(EnglishContext);

let saved: EnglishFile | null = null;

export const EnglishProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [english, setOn] = useState(loadEnglish);
  const [file, setFile] = useState<EnglishFile | null>(saved);
  const [failed, setFailed] = useState(false);

  const setEnglish = useCallback((on: boolean) => {
    setFailed(false);
    setOn(on);
    saveEnglish(on);
  }, []);

  useEffect(() => {
    if (!english || file) return;
    let gone = false;
    fetch(`${import.meta.env.BASE_URL}english.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: EnglishFile) => {
        saved = data;
        if (!gone) setFile(data);
      })
      .catch(() => {
        if (gone) return;
        setFailed(true);
        setOn(false);
      });
    return () => {
      gone = true;
    };
  }, [english, file]);

  const value = useMemo<EnglishState>(() => {
    const use = english ? file : null;
    return {
      english,
      failed,
      setEnglish,
      textOf: (q) => {
        const t = use?.questions[q.id];
        // Players' own questions stay as they wrote them
        if (!use || !t) return arabicText(q);
        return {
          question: t[0],
          answer: t[1],
          explanation: t[2],
          quoteText: use.backwards[q.id],
          yearTolerance: q.yearTolerance ? '1 year off is fine' : undefined,
          words: use.words[q.id],
          ltr: true,
        };
      },
      nameOf: (id, name) => use?.categories[id] || name,
    };
  }, [english, failed, file, setEnglish]);

  return <EnglishContext.Provider value={value}>{children}</EnglishContext.Provider>;
};

/** عربي | English */
export const LanguageSwitch: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { english, failed, setEnglish } = useEnglish();
  return (
    <div className={`grid justify-items-center gap-1 ${className}`}>
      <div role="group" aria-label="لغة الأسئلة" className="lang-switch">
        <button type="button" aria-pressed={!english} onClick={() => setEnglish(false)}>عربي</button>
        <button type="button" lang="en" aria-pressed={english} onClick={() => setEnglish(true)}>English</button>
      </div>
      {failed && <p role="status" className="text-base font-bold">ما قدرنا نجيب الإنجليزي. تأكدوا من النت وجرّبوا مرة ثانية.</p>}
    </div>
  );
};
