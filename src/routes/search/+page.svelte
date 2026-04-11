<script lang="ts">
	let { data } = $props();

	function getCategoryName(categoryId: string): string {
		const category = data.categories.find((c) => c.id === categoryId);
		return category?.name ?? '알 수 없음';
	}
</script>

<div class="mx-auto max-w-2xl">
	<h1 class="text-2xl font-bold text-gray-900">
		{#if data.query}
			"{data.query}" 검색 결과
		{:else}
			검색
		{/if}
	</h1>

	{#if data.error}
		<div class="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-600">
			{data.error}
		</div>
	{:else if data.posts.length === 0}
		<div class="mt-8 rounded-lg bg-white p-8 text-center shadow-sm">
			<p class="text-gray-500">검색된 결과가 없습니다.</p>
		</div>
	{:else}
		<p class="mt-2 text-sm text-gray-500">{data.posts.length}개의 게시물</p>
		<div class="mt-4 grid gap-4">
			{#each data.posts as post (post.id)}
				<a
					href="/categories/{post.categoryId}/posts/{post.id}"
					class="block rounded-lg bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
				>
					<div class="flex items-center gap-2">
						<span class="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
							{getCategoryName(post.categoryId)}
						</span>
						<span class="text-xs text-gray-400">
							{new Date(post.createdAt).toLocaleDateString('ko-KR')}
						</span>
					</div>
					<h2 class="mt-2 text-lg font-semibold text-gray-900">{post.title}</h2>
					<p class="mt-1 line-clamp-2 text-sm text-gray-700">{post.content}</p>
				</a>
			{/each}
		</div>
	{/if}

	<div class="mt-6">
		<a href="/" class="text-sm text-gray-500 hover:text-gray-700">← 홈으로</a>
	</div>
</div>
