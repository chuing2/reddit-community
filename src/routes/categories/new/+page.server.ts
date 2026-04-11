import { fail, redirect } from '@sveltejs/kit';
import { createCategory, categoryExists } from '$lib/server/categories';
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request }) => {
    const formData = await request.formData();
    const name = formData.get('name') as string | null;
    const description = formData.get('description') as string | null;

    if (!name?.trim()) {
      return fail(400, { error: '카테고리 이름을 입력해주세요.', name, description });
    }

    if (!description?.trim()) {
      return fail(400, { error: '카테고리 설명을 입력해주세요.', name, description });
    }

    if (await categoryExists(name)) {
      return fail(400, { error: '이미 존재하는 카테고리 이름입니다.', name, description });
    }

    await createCategory(name, description);

    redirect(303, '/');
  }
};
