import { error } from '@sveltejs/kit';
import { getCategoryById } from '$lib/server/categories';
import { getPostsByCategory } from '$lib/server/posts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const category = await getCategoryById(params.categoryId);

  if (!category) {
    error(404, '카테고리를 찾을 수 없습니다.');
  }

  const posts = await getPostsByCategory(category.id);

  return { category, posts };
};
