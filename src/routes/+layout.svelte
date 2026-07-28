<script lang="ts">
  import { dev } from '$app/environment';
  import { page } from '$app/state';
  import { ModeWatcher } from 'mode-watcher';
  import SEO from '$components/SEO.svelte';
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

<main
  id="content"
  class="container mx-auto min-h-screen selection:bg-cyan-300 selection:text-cyan-900"
>
  {@render children?.()}
</main>
