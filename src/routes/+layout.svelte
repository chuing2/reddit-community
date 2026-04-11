<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen bg-gray-100">
	<nav class="bg-white shadow-sm">
		<div class="mx-auto max-w-4xl px-4 py-3">
			<a href="/" class="text-xl font-bold text-orange-500 hover:text-orange-600">
				🏠 커뮤니티
			</a>
		</div>
	</nav>

	<main class="mx-auto max-w-4xl px-4 py-6">
		{@render children()}
	</main>
</div>
