<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
</script>

<div class="mx-auto max-w-lg">
	<h1 class="text-2xl font-bold text-gray-900">카테고리 만들기</h1>

	<form method="POST" use:enhance class="mt-6 space-y-4 rounded-lg bg-white p-6 shadow-sm">
		{#if form?.error}
			<div class="rounded-md bg-red-50 p-3 text-sm text-red-600">
				{form.error}
			</div>
		{/if}

		<div>
			<label for="name" class="block text-sm font-medium text-gray-700">이름</label>
			<input
				id="name"
				name="name"
				type="text"
				value={form?.name ?? ''}
				placeholder="카테고리 이름"
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
			/>
		</div>

		<div>
			<label for="description" class="block text-sm font-medium text-gray-700">설명</label>
			<textarea
				id="description"
				name="description"
				rows="3"
				placeholder="카테고리에 대한 설명"
				class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
			>{form?.description ?? ''}</textarea>
		</div>

		<div class="flex gap-3">
			<button
				type="submit"
				class="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
			>
				만들기
			</button>
			<a
				href="/"
				class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
			>
				취소
			</a>
		</div>
	</form>
</div>
