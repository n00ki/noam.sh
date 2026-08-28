<script lang="ts">
  import { dev } from '$app/environment';
  import { page } from '$app/state';
  import { ModeWatcher } from 'mode-watcher';
  import SEO from '$components/SEO.svelte';
  import ColorBar from '$components/ColorBar.svelte';
  import '../styles/app.css';

  interface Props {
    children?: import('svelte').Snippet;
  }

  let { children }: Props = $props();
</script>

<svelte:head>
  {#if !dev}
    <script defer src="https://assets.onedollarstats.com/stonks.js"></script>
  {/if}
</svelte:head>

<SEO {...page.data.metadata ?? {}} />

<ModeWatcher disableTransitions={false} />

<a href="#content" class="skip-link"> Skip to content </a>

<main id="content" class="mx-auto min-h-screen w-full max-w-[1100px] px-6 md:px-10">
  {@render children?.()}
</main>

<ColorBar />

<div class="film-grain" aria-hidden="true"></div>
