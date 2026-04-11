<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';

	let { children } = $props();

	let query = $derived(page.url.searchParams.get('q') ?? '');
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen bg-gray-100">
	<nav class="bg-white shadow-sm">
		<div class="mx-auto max-w-4xl px-4 py-3 flex items-center gap-4">
			<a href="/" class="text-xl font-bold text-orange-500 hover:text-orange-600 shrink-0">
				🏠 커뮤니티
			</a>
			<form method="GET" action="/search" class="flex-1">
				<input
					name="q"
					type="text"
					value={query}
					placeholder="게시물 검색..."
					maxlength={100}
					class="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
				/>
			</form>
		</div>
	</nav>

	<main class="mx-auto max-w-4xl px-4 py-6">
		{@render children()}
	</main>
</div>
