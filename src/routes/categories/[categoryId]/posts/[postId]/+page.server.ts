import { error, fail, redirect } from '@sveltejs/kit';
import { getCategoryById } from '$lib/server/categories';
import { getPostById, updatePost, deletePost } from '$lib/server/posts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const category = await getCategoryById(params.categoryId);

  if (!category) {
    error(404, '카테고리를 찾을 수 없습니다.');
  }

  const post = await getPostById(params.postId);

  if (!post || post.categoryId !== category.id) {
    error(404, '게시물을 찾을 수 없습니다.');
  }

  return { category, post };
};

export const actions: Actions = {
  update: async ({ request, params }) => {
    const post = await getPostById(params.postId);

    if (!post) {
      error(404, '게시물을 찾을 수 없습니다.');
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

    await updatePost(post.id, title, content);

    redirect(303, `/categories/${params.categoryId}/posts/${post.id}`);
  },

  delete: async ({ params }) => {
    const post = await getPostById(params.postId);

    if (!post) {
      error(404, '게시물을 찾을 수 없습니다.');
    }

    await deletePost(post.id);

    redirect(303, `/categories/${params.categoryId}`);
  }
};
