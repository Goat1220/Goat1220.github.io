import { getCollection } from 'astro:content';

/**
 * 공개할 글을 최신순으로. 초안과 날짜가 아직 오지 않은 글(예약 글)은 개발 서버에서만 포함한다.
 * 날짜만 적은 글은 그날 UTC 0시(한국 시간 오전 9시)부터 보이고, 매일 아침 예약 빌드가 새로 올린다.
 */
export async function getPosts() {
  const now = new Date();
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || (!data.draft && data.date <= now));
  // 같은 날 올린 글은 번호(파일 이름)가 큰 쪽이 먼저.
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.id.localeCompare(a.id));
}
