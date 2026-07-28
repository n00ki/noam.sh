<script lang="ts">
  import { resolve } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
  import { inview } from 'svelte-inview';

  // Components
  import Marquee from '$components/Marquee.svelte';
  import Grid from '$components/project/Grid.svelte';
  import ThemeSwitcher from '$lib/components/ThemeSwitcher.svelte';

  // Icons
  import { ArrowUp, Mail, Notebook, Slash } from '@lucide/svelte';
  import BlueskyLogo from '$lib/assets/icons/BlueskyLogo.svelte';
  import GithubLogo from '$lib/assets/icons/GithubLogo.svelte';
  import InstagramLogo from '$lib/assets/icons/InstagramLogo.svelte';
  import LinkedinLogo from '$lib/assets/icons/LinkedinLogo.svelte';
  import XLogo from '$lib/assets/icons/XLogo.svelte';

  let { data } = $props();

  const socialLinkClass =
    'rounded-sm transition-colors duration-300 ease-in-out hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';
  let showCompactHeader = $state(false);
</script>

<div>
  {#if showCompactHeader}
    <header
      transition:fly={{ x: -100, duration: 500 }}
      class="fixed top-0 left-0 z-50 w-full bg-background p-4"
    >
      <a
        href={resolve('/')}
        aria-label="Back to the top"
        class="inline-flex h-9 items-center justify-center rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <ArrowUp aria-hidden="true" class="size-5 text-secondary-foreground" />
        <span transition:fly={{ y: 15 }} class="text-lg font-semibold">NS</span>
      </a>
    </header>
  {/if}

  <section
    use:inview={{ rootMargin: '-50%' }}
    oninview_enter={() => (showCompactHeader = false)}
    oninview_leave={() => (showCompactHeader = true)}
    aria-labelledby="intro-heading"
    class="grid min-h-dvh w-full content-center justify-center"
  >
    <div class="flex items-center gap-2">
      <h1 id="intro-heading" transition:fly={{ y: 15 }} class="text-3xl font-semibold">
        Noam Shemesh
      </h1>
      <ThemeSwitcher />
    </div>
    <p transition:fly={{ y: 15, delay: 100 }} class="py-1 text-lg font-thin text-foreground/80">
      Life Enthusiast on an Entrepreneurial Journey
    </p>
    <p
      transition:fly={{ y: 15, delay: 200 }}
      class="text-sm font-extralight tracking-tight text-muted-foreground"
    >
      Crafting Web Experiences for fellow Creatives and Makers
    </p>

    <nav transition:fly={{ y: 15, delay: 300 }} aria-label="Page sections" class="my-12">
      <a
        href="#projects"
        class="group inline-flex items-center gap-2 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <span
          aria-hidden="true"
          class="h-0.5 w-8 bg-primary transition-all duration-300 ease-in-out group-hover:w-12 group-focus-visible:w-12"
        ></span>
        <span
          class="text-base font-medium tracking-wide transition-all duration-300 ease-in-out group-hover:tracking-wider"
        >
          PROJECTS
        </span>
      </a>
    </nav>

    <nav
      transition:fade={{ delay: 150 }}
      aria-label="Social links"
      class="flex w-full items-center gap-4 text-2xl text-muted-foreground/70"
    >
      <a href="mailto:noams@hey.com" aria-label="Email Noam" class={socialLinkClass}>
        <Mail aria-hidden="true" class="size-5" />
      </a>
      <a
        rel="noopener noreferrer"
        href="https://bsky.app/profile/noam.sh"
        target="_blank"
        aria-label="Noam on Bluesky"
        class={socialLinkClass}
      >
        <span aria-hidden="true"><BlueskyLogo /></span>
      </a>
      <a
        rel="noopener noreferrer"
        href="https://x.com/n00kis"
        target="_blank"
        aria-label="Noam on X"
        class={socialLinkClass}
      >
        <span aria-hidden="true"><XLogo /></span>
      </a>
      <a
        rel="noopener noreferrer"
        href="https://github.com/n00ki"
        target="_blank"
        aria-label="Noam on GitHub"
        class={socialLinkClass}
      >
        <span aria-hidden="true"><GithubLogo /></span>
      </a>
      <a
        rel="noopener noreferrer"
        href="https://www.linkedin.com/in/noam-shemesh"
        target="_blank"
        aria-label="Noam on LinkedIn"
        class={socialLinkClass}
      >
        <span aria-hidden="true"><LinkedinLogo /></span>
      </a>
      <a
        rel="noopener noreferrer"
        href="https://www.instagram.com/noamshemesh/"
        target="_blank"
        aria-label="Noam on Instagram"
        class={socialLinkClass}
      >
        <span aria-hidden="true"><InstagramLogo /></span>
      </a>
      <span aria-hidden="true" class="text-muted-foreground">
        <Slash class="size-5" />
      </span>
      <a
        rel="noopener noreferrer"
        href="https://noams.blog"
        target="_blank"
        aria-label="Noam's blog"
        class={socialLinkClass}
      >
        <Notebook aria-hidden="true" class="size-5" />
      </a>
    </nav>
  </section>

  <div id="projects" class="min-h-screen scroll-mt-16 pt-16 md:pt-24">
    <Grid projects={data.projects} />
  </div>
</div>

<div class="absolute bottom-0 left-0 hidden w-full md:block">
  <Marquee />
</div>
