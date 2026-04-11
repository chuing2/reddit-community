import { error, fail, redirect } from '@sveltejs/kit';
import { getCategoryById } from '$lib/server/categories';
import { createPost } from '$lib/server/posts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const category = await getCategoryById(params.categoryId);

  if (!category) {
    error(404, '카테고리를 찾을 수 없습니다.');
  }

  return { category };
};

export const actions: Actions = {
  default: async ({ request, params }) => {
    const category = await getCategoryById(params.categoryId);

    if (!category) {
      error(404, '카테고리를 찾을 수 없습니다.');
    }

    const formData = await request.formData();
    const title = formData.get('title') as string | null;
    const content = formData.get('content') as string | null;

    if (!title?.trim()) {
      return fail(400, { error: '제목을 입력해주세요.', title, content });
    }

    if (!content?.trim()) {
      return fail(400, { error: '내용을 입력해주세요.', title, content });
    }

    await createPost(category.id, title, content);

    redirect(303, `/categories/${category.id}`);
  }
};
