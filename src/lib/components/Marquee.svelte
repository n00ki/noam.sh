<script lang="ts">
  const words = [
    'creativity',
    'music',
    'code',
    'learning',
    'collaboration',
    'design',
    'art',
    'technology',
    'craftsmanship',
    'impact',
    'knowledge',
    'community',
    'growth',
    'business',
    'open source'
  ];
</script>

{#snippet track()}
  {#each words as word (word)}
    <li class="flex items-center gap-6 px-3 whitespace-nowrap">
      {word}
      <span aria-hidden="true" class="text-[0.5rem]">●</span>
    </li>
  {/each}
{/snippet}

<article
  id="marquee"
  aria-label="marquee"
  class="group flex overflow-x-scroll border-y border-foreground/10 mask-[linear-gradient(to_right,transparent_0,black_120px,black_calc(100%-120px),transparent_100%)] font-mono text-[11px] tracking-[0.25em] text-muted-foreground/80 uppercase select-none motion-safe:overflow-x-hidden"
>
  <div class="relative">
    <ul
      class="flex py-3 motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]"
    >
      {@render track()}
    </ul>
    <ul
      aria-hidden="true"
      class="absolute top-0 flex py-3 motion-safe:animate-marquee2 motion-safe:group-hover:[animation-play-state:paused]"
    >
      {@render track()}
    </ul>
  </div>
</article>
