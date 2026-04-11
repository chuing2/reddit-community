<script lang="ts">
	let { data } = $props();
</script>

<div class="flex items-center justify-between">
	<h1 class="text-2xl font-bold text-gray-900">카테고리</h1>
	<a
		href="/categories/new"
		class="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
	>
		+ 카테고리 만들기
	</a>
</div>

{#if data.categories.length === 0}
	<div class="mt-8 rounded-lg bg-white p-8 text-center shadow-sm">
		<p class="text-gray-500">아직 카테고리가 없습니다.</p>
		<p class="mt-2 text-sm text-gray-400">첫 번째 카테고리를 만들어보세요!</p>
	</div>
{:else}
	<div class="mt-6 grid gap-4">
		{#each data.categories as category (category.id)}
			<a
				href="/categories/{category.id}"
				class="block rounded-lg bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
			>
				<h2 class="text-lg font-semibold text-gray-900">{category.name}</h2>
				<p class="mt-1 text-sm text-gray-600">{category.description}</p>
				<p class="mt-2 text-xs text-gray-400">
					{new Date(category.createdAt).toLocaleDateString('ko-KR')}
				</p>
			</a>
		{/each}
	</div>
{/if}
