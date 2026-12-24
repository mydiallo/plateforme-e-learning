import type { ExamDefinition, ExamQuestion, StudyResource } from '../../types/exam';
import { aiforceFoundationsExam } from './aiforce-foundations';
import { agentforceSpecialistExam } from './agentforce-specialist';

export const BUILT_IN_EXAMS: ExamDefinition[] = [
  aiforceFoundationsExam,
  agentforceSpecialistExam,
];

export function parseTimestampToSeconds(ts?: string): number | null {
  if (!ts) return null;
  const parts = ts.split(':').map((p) => Number(p.trim()));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

export function buildVideoUrlWithTimestamp(baseUrl: string, timestamp?: string): string {
  const seconds = parseTimestampToSeconds(timestamp);
  if (seconds === null) return baseUrl;
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}t=${seconds}s`;
}

export function findResourceById(exam: ExamDefinition, resourceId: string): StudyResource | undefined {
  const globalMatch = exam.globalResources.find((r) => r.id === resourceId);
  if (globalMatch) return globalMatch;
  for (const domain of exam.domains) {
    const match = domain.resources.find((r) => r.id === resourceId);
    if (match) return match;
  }
  return undefined;
}

export function resolveQuestionResource(
  exam: ExamDefinition,
  question: ExamQuestion
): { resource: StudyResource; effectiveUrl: string; videoUrl?: string } {
  const domain = exam.domains.find((d) => d.id === question.domainId);
  const found =
    findResourceById(exam, question.resourceRefId) ||
    domain?.resources[0] ||
    exam.globalResources[0] || {
      id: 'fallback-guide',
      title: 'Guide officiel de la certification',
      url: exam.officialGuideUrl,
      type: 'guide' as const,
    };

  const effectiveUrl = question.resourceUrlOverride || found.url;
  const crashVideo = exam.globalResources.find((r) => r.type === 'video');
  const videoUrl =
    question.videoTimestamp && crashVideo
      ? buildVideoUrlWithTimestamp(crashVideo.url, question.videoTimestamp)
      : undefined;

  return { resource: found, effectiveUrl, videoUrl };
}
