import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_KEYS } from './categories';
import { GAME_KEYS } from './games';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORY_KEYS),
    // 게임 개발 글은 어느 게임의 글인지 꼭 적는다 (games.ts의 키).
    game: z.enum(GAME_KEYS).optional(),
    tags: z.array(z.string()).default([]),
    // 초안은 개발 서버에서만 보이고 배포되지 않는다.
    draft: z.boolean().default(false),
    image: z.string().optional(),
  }).refine((data) => (data.category === 'gamedev') === (data.game !== undefined), {
    path: ['game'],
    message: 'category가 gamedev인 글에만, 그리고 반드시 game을 적어야 합니다 (src/games.ts).',
  }),
});

export const collections = { posts };
