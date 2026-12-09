/**
 * MOCK assistant – answers from the local knowledge base in src/data/assistant.ts.
 * Swap `getAnswer` for a real LLM / backend call when the API is ready.
 */
import { chatFallback, chatTopics } from '@/data/assistant';
import { pickText } from '@/i18n';
import type { Lang } from '@/types';

/** Unicode-normalise so Devanagari typed as composed/decomposed characters still matches */
const normalize = (s: string) => (typeof s.normalize === 'function' ? s.normalize('NFC') : s).toLowerCase().trim();

export function getAnswer(question: string, lang: Lang): string {
  const q = normalize(question);
  let bestScore = 0;
  let bestAnswer = chatFallback;

  for (const topic of chatTopics) {
    let score = 0;
    for (const keyword of topic.keywords) {
      const k = normalize(keyword);
      if (k && q.includes(k)) score += k.length >= 6 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = topic.answer;
    }
  }
  return pickText(lang, bestAnswer);
}

export function getTopicAnswer(topicId: string, lang: Lang): string | null {
  const topic = chatTopics.find((t) => t.id === topicId);
  return topic ? pickText(lang, topic.answer) : null;
}

/** Simulated "thinking" time proportional to answer length */
export function typingDelay(answer: string) {
  return Math.min(2200, 700 + answer.length * 6);
}
