<script lang="ts">
	let { data } = $props();
</script>

<div class="flex items-center justify-between">
	<div>
		<h1 class="text-2xl font-bold text-gray-900">{data.category.name}</h1>
		<p class="mt-1 text-sm text-gray-600">{data.category.description}</p>
	</div>
	<a
		href="/categories/{data.category.id}/posts/new"
		class="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
	>
		+ 글 작성하기
	</a>
</div>

{#if data.posts.length === 0}
	<div class="mt-8 rounded-lg bg-white p-8 text-center shadow-sm">
		<p class="text-gray-500">아직 게시물이 없습니다.</p>
		<p class="mt-2 text-sm text-gray-400">첫 번째 글을 작성해보세요!</p>
	</div>
{:else}
	<div class="mt-6 grid gap-4">
		{#each data.posts as post (post.id)}
			<a
				href="/categories/{data.category.id}/posts/{post.id}"
				class="block rounded-lg bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
			>
				<h2 class="text-lg font-semibold text-gray-900">{post.title}</h2>
				<p class="mt-2 line-clamp-2 text-sm text-gray-700">{post.content}</p>
				<p class="mt-3 text-xs text-gray-400">
					{new Date(post.createdAt).toLocaleDateString('ko-KR')}
				</p>
			</a>
		{/each}
	</div>
{/if}

<div class="mt-6">
	<a href="/" class="text-sm text-gray-500 hover:text-gray-700">← 카테고리 목록으로</a>
</div>
