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

{#snippet wordItem(word: string)}
  <li
    class="px-8 whitespace-nowrap transition-all duration-500 ease-in-out hover:scale-125 hover:bg-linear-to-r hover:from-muted-foreground hover:to-accent-foreground hover:bg-clip-text hover:font-black hover:text-clip hover:text-transparent"
  >
    {word}.
  </li>
{/snippet}

<article
  id="marquee"
  aria-label="marquee"
  class="group -z-50 flex overflow-x-scroll mask-[linear-gradient(to_right,transparent_0,black_200px,black_calc(100%-200px),transparent_100%)] text-muted-foreground opacity-25 select-none motion-safe:overflow-x-hidden"
>
  <div class="relative">
    <ul
      class="flex py-4 motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]"
    >
      {#each words as word, i (`${word}-${i}`)}
        {@render wordItem(word)}
      {/each}
    </ul>
    <ul
      aria-hidden="true"
      class="absolute top-0 flex py-4 group-hover:[animation-play-state:paused] motion-safe:animate-marquee2"
    >
      {#each words as word, i (`${word}-${i}`)}
        {@render wordItem(word)}
      {/each}
    </ul>
  </div>
</article>
