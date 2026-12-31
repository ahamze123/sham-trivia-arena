import type { LifelineDefinition, LifelineId } from '../types/game';

export const LIFELINES: LifelineDefinition[] = [
  {
    id: 'two_answers',
    name: 'جاوب جوابين',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'محتار بين جوابين؟ إلك محاولتين بنفس السؤال لتضمن النقاط!',
    color: '#2563EB',
    ringColor: '#2563EB',
  },
  {
    id: 'call_friend',
    name: 'اتصال بصديق',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'دقّ لصاحبك الفهمان! معك دقيقة كاملة تتشاور معه.',
    color: '#10B981',
    ringColor: '#10B981',
  },
  {
    id: 'pit',
    name: 'الحفرة',
    timing: 'before',
    timingLabel: 'تُفعَّل قبل فتح السؤال',
    description: 'احفر للمنافس! إذا جاوبت صح تاخد النقاط وتنخصم نفسها من الفريق الثاني.',
    color: '#F43F5E',
    ringColor: '#F43F5E',
  },
  {
    id: 'rest',
    name: 'استريح',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'اختر أذكى لاعب بالفريق المنافس وخلّيه يستريح عن هالسؤال!',
    color: '#F59E0B',
    ringColor: '#F59E0B',
  },
  {
    id: 'trap',
    name: 'الفخ',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'حوّل السؤال للفريق المنافس! إذا أخطأ بالإجابة ينخصم منه نقاط السؤال.',
    color: '#E11D48',
    ringColor: '#E11D48',
    isNew: true,
  },
];

export function getLifelineDef(id: LifelineId): LifelineDefinition {
  return LIFELINES.find((l) => l.id === id) || LIFELINES[0];
}
