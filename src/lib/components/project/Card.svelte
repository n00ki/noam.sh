<script lang="ts">
  import type { Project } from '#lib/data/projects.ts';

  import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';

  interface Props {
    project: Project;
  }

  let { project }: Props = $props();

  const link = $derived(
    project.link ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' } : undefined
  );

  const tick = $derived(
    {
      dev: 'bg-web',
      music: 'bg-sound',
      community: 'bg-community'
    }[project.type]
  );
</script>

<li class="group relative border-b border-foreground/15">
  <svelte:element
    this={link ? 'a' : 'article'}
    {...link}
    class="block rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  >
    <div class="flex items-start justify-between gap-6 py-6">
      <div class="min-w-0">
        <div class="flex items-baseline gap-2">
          <h3 class="text-xl font-medium tracking-tight md:text-2xl">
            {project.title}
          </h3>
          {#if link}
            <ArrowUpRight
              aria-hidden="true"
              class="size-4 shrink-0 self-center opacity-40 transition-all duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          {/if}
        </div>
        <p class="mt-2 max-w-[60ch] text-sm leading-relaxed font-light text-muted-foreground">
          {project.description}
        </p>
      </div>

      <img
        src={project.icon}
        alt=""
        class="mt-2 size-5 shrink-0 opacity-60 grayscale transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:grayscale-0"
      />
    </div>

    <span
      aria-hidden="true"
      class="absolute top-0 -left-4 h-full w-[2px] {tick} origin-top scale-y-0 transition-transform duration-300 ease-in-out group-focus-within:scale-y-100 group-hover:scale-y-100 md:-left-6"
    ></span>
  </svelte:element>
</li>
