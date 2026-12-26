import type { CollectionEntry } from 'astro:content';
import { CATEGORIES } from './categories';

// '게임 개발' 글을 게임별로 나누는 하위 탭 (탭 순서대로). 글 frontmatter의 game에는 키(pet 등)를 쓴다.
// 새 게임의 개발일지를 시작할 때는 여기에 한 줄을 더하면 탭과 페이지가 생긴다.
export const GAMES = {
  pet: { name: '창가 친구들', description: '작업 표시줄 위 작은 방에서 고양이와 지내는 데스크톱 펫 게임.' },
  kyk: { name: 'kyk', description: '일하면서 작업 표시줄 위에 켜 두는 방치형 RPG.' },
  dungeonrace: { name: 'DungeonRace', description: '세 명의 모험가가 팀을 짜서 매번 새로 만들어지는 던전을 달려 나가는 게임.' },
  boardgame: { name: '보드게임', description: '웹에서 할 수 있게 만든 보드게임들의 제작기.' },
} as const;

export type GameKey = keyof typeof GAMES;
export const GAME_KEYS = Object.keys(GAMES) as [GameKey, ...GameKey[]];

/** 화면에 보일 태그: 게임 이름표와 같은 태그는 두 번 보이지 않게 뺀다. */
export function tagsOf({ data }: CollectionEntry<'posts'>) {
  return data.tags.filter((tag) => !data.game || tag !== GAMES[data.game].name);
}

/** 글에 붙는 분류 이름표: 게임 개발 글은 게임 이름, 나머지는 카테고리 이름. */
export function labelOf({ data }: CollectionEntry<'posts'>) {
  return data.game
    ? { name: GAMES[data.game].name, href: `/category/gamedev/${data.game}/` }
    : { name: CATEGORIES[data.category].name, href: `/category/${data.category}/` };
}
