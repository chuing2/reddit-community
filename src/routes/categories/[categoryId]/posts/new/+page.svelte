<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();
</script>

<div class="mx-auto max-w-lg">
	<h1 class="text-2xl font-bold text-gray-900">{data.category.name}에 글 작성</h1>

	<form method="POST" use:enhance class="mt-6 space-y-4 rounded-lg bg-white p-6 shadow-sm">
		{#if form?.error}
			<div class="rounded-md bg-red-50 p-3 text-sm text-red-600">
				{form.error}
			</div>
		{/if}

		<div>
			<label for="title" class="block text-sm font-medium text-gray-700">제목</label>
			<input
				id="title"
				name="title"
				type="text"
				value={form?.title ?? ''}
				placeholder="게시물 제목"
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
			/>
		</div>

		<div>
			<label for="content" class="block text-sm font-medium text-gray-700">내용</label>
			<textarea
				id="content"
				name="content"
				rows="6"
				placeholder="게시물 내용을 작성하세요"
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
			>{form?.content ?? ''}</textarea>
		</div>

		<div class="flex gap-3">
			<button
				type="submit"
				class="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
			>
				작성하기
			</button>
			<a
				href="/categories/{data.category.id}"
				class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
			>
				취소
			</a>
		</div>
	</form>
</div>
