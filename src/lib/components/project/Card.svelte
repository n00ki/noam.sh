<script lang="ts">
  import type { Project } from '$lib/data/projects';

  import { SquareArrowOutUpRight } from '@lucide/svelte';
  import MusicalNote from '$lib/assets/icons/MusicalNote.svelte';
  import CodeBracket from '$lib/assets/icons/CodeBracket.svelte';
  import Users from '$lib/assets/icons/Users.svelte';

  interface Props {
    project: Project;
  }

  let { project }: Props = $props();
</script>

{#snippet content()}
  <div class="flex items-center justify-between">
    <div>
      <div class="inline-flex items-center gap-2">
        <h3
          class="text-lg leading-7 font-bold tracking-wider text-foreground lg:text-foreground/90"
        >
          {project.title}
        </h3>
        {#if project.link}
          <SquareArrowOutUpRight aria-hidden="true" size="16" />
        {/if}
      </div>
      <div class="flex items-center gap-2">
        <span aria-hidden="true">
          {#if project.type === 'dev'}
            <CodeBracket />
          {:else if project.type === 'music'}
            <MusicalNote />
          {:else}
            <Users />
          {/if}
        </span>
        <p class="text-xs font-light tracking-widest text-muted-foreground uppercase">
          {project.role}
        </p>
      </div>
    </div>
    <img
      src={project.icon}
      alt=""
      class="size-6 rounded-lg opacity-70 transition-opacity duration-300 ease-in-out group-hover:opacity-90"
    />
  </div>
  <p class="py-2 text-xs font-extralight">{project.description}</p>
{/snippet}

{#if project.link}
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    class="card group z-10 block rounded-md border border-transparent bg-transparent p-4 text-foreground transition-all duration-300 ease-in-out hover:border-border hover:bg-accent hover:drop-shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:h-40"
  >
    {@render content()}
  </a>
{:else}
  <article class="card z-10 rounded-md bg-transparent p-4 text-foreground md:h-40">
    {@render content()}
  </article>
{/if}
