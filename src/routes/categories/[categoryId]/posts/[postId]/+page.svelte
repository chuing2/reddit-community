<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let isEditing = $state(false);
</script>

<div class="mx-auto max-w-2xl">
	<div class="rounded-lg bg-white p-6 shadow-sm">
		{#if isEditing}
			<form method="POST" action="?/update" use:enhance class="space-y-4">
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
						value={form?.title ?? data.post.title}
						class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
					/>
				</div>

				<div>
					<label for="content" class="block text-sm font-medium text-gray-700">내용</label>
					<textarea
						id="content"
						name="content"
						rows="8"
						class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
					>{form?.content ?? data.post.content}</textarea>
				</div>

				<div class="flex gap-3">
					<button
						type="submit"
						class="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
					>
						저장
					</button>
					<button
						type="button"
						onclick={() => (isEditing = false)}
						class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
					>
						취소
					</button>
				</div>
			</form>
		{:else}
			<h1 class="text-2xl font-bold text-gray-900">{data.post.title}</h1>
			<p class="mt-1 text-xs text-gray-400">
				{new Date(data.post.createdAt).toLocaleDateString('ko-KR')}
			</p>
			<p class="mt-4 text-gray-700 whitespace-pre-wrap">{data.post.content}</p>

			<div class="mt-6 flex gap-3">
				<button
					onclick={() => (isEditing = true)}
					class="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
				>
					수정
				</button>
				<form
					method="POST"
					action="?/delete"
					use:enhance={({ cancel }) => {
						if (!confirm('정말 삭제하시겠습니까?')) {
							cancel();
						}
					}}
				>
					<button
						type="submit"
						class="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
					>
						삭제
					</button>
				</form>
			</div>
		{/if}
	</div>

	<div class="mt-6">
		<a
			href="/categories/{data.category.id}"
			class="text-sm text-gray-500 hover:text-gray-700"
		>
			← {data.category.name}으로 돌아가기
		</a>
	</div>
</div>
