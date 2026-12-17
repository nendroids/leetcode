import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'LeetCode';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const gitConfig = {
  user: 'nendroids',
  repo: 'leetcode',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: getImageUrl(segments, page.locale) };
}
