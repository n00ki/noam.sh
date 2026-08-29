<script lang="ts">
  import { resolve } from '$app/paths';
  import { scrollY } from 'svelte/reactivity/window';
  import { fade, fly } from 'svelte/transition';
  import { inview } from 'svelte-inview';

  import Marquee from '$components/Marquee.svelte';
  import Grid from '$components/project/Grid.svelte';
  import ThemeSwitcher from '$components/ThemeSwitcher.svelte';
  import ArrowUp from '@lucide/svelte/icons/arrow-up';

  import portrait from '$lib/assets/portrait.webp';

  let { data } = $props();

  const socials = [
    { label: 'email', href: 'mailto:noams@hey.com' },
    { label: 'github', href: 'https://github.com/n00ki' },
    { label: 'x', href: 'https://x.com/n00kis' },
    { label: 'bluesky', href: 'https://bsky.app/profile/noam.sh' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/noam-shemesh' },
    { label: 'instagram', href: 'https://www.instagram.com/noamshemesh/' },
    { label: 'blog', href: 'https://noams.blog' }
  ];

  const externalAttrs = (href: string) =>
    href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  const socialLinkClass =
    'rounded-sm underline-offset-4 transition-colors duration-300 ease-in-out hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

  const proseLinkClass =
    'rounded-sm underline decoration-foreground/30 underline-offset-4 transition-colors duration-300 ease-in-out hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

  const edgeFadeClass =
    'edge-fade pointer-events-none fixed inset-x-0 z-40 h-[clamp(6rem,16svh,11rem)] transition-opacity duration-200 motion-reduce:transition-none print:hidden forced-colors:hidden';

  let showCompactHeader = $state(false);
  const showEdgeFade = $derived((scrollY.current ?? 0) > 0);
</script>

{#snippet jumpLink(href: string, label: string)}
  <a
    {href}
    class="group rounded-sm transition-colors duration-300 ease-in-out hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  >
    <span
      aria-hidden="true"
      class="inline-block transition-transform duration-300 ease-in-out group-hover:translate-y-0.5"
      >↓</span
    >
    {label}
  </a>
{/snippet}

{#if showCompactHeader}
  <header transition:fly={{ x: -100, duration: 500 }} class="fixed top-4 left-4 z-50">
    <a
      href={resolve('/')}
      aria-label="Back to the top"
      class="flex items-center gap-1 rounded-sm border border-foreground/25 bg-background/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase backdrop-blur transition-colors duration-300 ease-in-out hover:border-foreground/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <ArrowUp aria-hidden="true" class="size-3" />
      NS
    </a>
  </header>
{/if}

<div
  aria-hidden="true"
  class={[
    edgeFadeClass,
    'top-0 bg-[linear-gradient(to_bottom,oklch(var(--background)/0.97),oklch(var(--background)/0))]',
    showEdgeFade ? 'opacity-100' : 'opacity-0'
  ]}
></div>
<div
  aria-hidden="true"
  class={[
    edgeFadeClass,
    'bottom-0 bg-[linear-gradient(to_top,oklch(var(--background)/0.97),oklch(var(--background)/0))]',
    showEdgeFade ? 'opacity-100' : 'opacity-0'
  ]}
></div>

<section
  use:inview={{ rootMargin: '-50%' }}
  oninview_enter={() => (showCompactHeader = false)}
  oninview_leave={() => (showCompactHeader = true)}
  aria-labelledby="intro-heading"
  class="relative flex min-h-svh flex-col"
>
  <header class="z-50 flex items-center justify-between pt-6">
    <a
      href={resolve('/')}
      class="rounded-sm font-mono text-[11px] font-bold tracking-[0.25em] uppercase focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      noam.sh
    </a>
    <ThemeSwitcher />
  </header>

  <div class="relative flex flex-1 flex-col justify-center sm:flex-row sm:items-center">
    <div
      aria-hidden="true"
      class="pointer-events-none relative mx-auto w-[62vw] max-w-[19rem] self-center sm:absolute sm:top-1/2 sm:right-0 sm:mx-0 sm:w-[22rem] sm:max-w-none sm:-translate-y-1/2 lg:w-[27rem]"
    >
      <img
        src={portrait}
        alt=""
        width="864"
        height="985"
        fetchpriority="high"
        decoding="async"
        class="w-full [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent),radial-gradient(140%_110%_at_50%_0%,black_55%,transparent_95%)] [mask-composite:intersect] object-center"
      />
    </div>

    <div class="relative z-10 w-full pt-4 sm:pt-0">
      <h1
        id="intro-heading"
        transition:fly={{ y: 15, delay: 75 }}
        class="max-w-[8ch] text-[clamp(3.25rem,11vw,8rem)] leading-[0.92] font-medium tracking-[-0.03em] uppercase"
      >
        Noam Shemesh
      </h1>
      <p
        transition:fly={{ y: 15, delay: 150 }}
        class="mt-8 max-w-[26ch] text-xl font-light md:text-2xl"
      >
        I make things for people who make things.
      </p>
      <p
        transition:fly={{ y: 15, delay: 225 }}
        class="mt-3 max-w-[52ch] text-sm font-light text-muted-foreground"
      >
        Product at Waves Audio · self-taught web developer · trained music producer &amp; sound
        engineer.
      </p>

      <nav
        transition:fade={{ delay: 300 }}
        aria-label="Social links"
        class="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs lowercase"
      >
        {#each socials as social, i (social.label)}
          <a href={social.href} class={socialLinkClass} {...externalAttrs(social.href)}>
            {social.label}
          </a>
          {#if i < socials.length - 1}
            <span aria-hidden="true" class="text-muted-foreground/50">·</span>
          {/if}
        {/each}
      </nav>
    </div>
  </div>

  <div
    transition:fade={{ delay: 400 }}
    class="z-10 flex items-center gap-8 pb-6 font-mono text-[11px] tracking-[0.2em] uppercase"
  >
    {@render jumpLink('#projects', 'Projects')}
    {@render jumpLink('#about', 'About')}
  </div>
</section>

<div id="projects" class="scroll-mt-16 pt-16 md:pt-24">
  <Grid projects={data.projects} />
</div>

<section
  id="about"
  aria-labelledby="about-heading"
  class="mt-24 grid scroll-mt-16 gap-4 md:mt-32 md:grid-cols-[9rem_1fr] md:gap-8"
>
  <h2
    id="about-heading"
    class="pt-1 font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase"
  >
    /about
  </h2>
  <div class="max-w-[62ch] space-y-4 leading-relaxed font-light">
    <p>
      Hey 👋 I'm Noam. By day I do product at
      <a
        href="https://www.waves.com"
        target="_blank"
        rel="noopener noreferrer"
        class={proseLinkClass}>Waves Audio</a
      >, building tools for the people who make music happen. The rest of the time I focus on
      crafting web things for fellow artisans.
    </p>
    <p>
      Life enthusiast and entrepreneurial spirit, passionate about thoughtful, human-centered
      experiences for creative professionals.
    </p>
  </div>
</section>

<footer class="mt-24 pb-12 md:mt-32">
  <Marquee />
</footer>
