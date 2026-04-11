import { searchPosts } from '$lib/server/posts';
import { getCategories } from '$lib/server/categories';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
  const query = url.searchParams.get('q')?.trim() ?? '';

  if (!query) {
    return { posts: [], categories: [], query: '', error: '검색어를 입력해주세요.' };
  }

  if (query.length > 100) {
    return { posts: [], categories: [], query, error: '검색어는 100자 이하로 입력해주세요.' };
  }

  const [posts, categories] = await Promise.all([
    searchPosts(query),
    getCategories()
  ]);

  return { posts, categories, query, error: null };
};
