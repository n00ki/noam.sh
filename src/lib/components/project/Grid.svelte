<script lang="ts">
  import { type Project } from '#lib/data/projects.ts';
  import Card from '#components/project/Card.svelte';

  interface Props {
    projects: Project[];
  }

  let { projects }: Props = $props();

  const groups = $derived(
    [
      { label: 'Web & Product', items: projects.filter((p) => p.type === 'dev') },
      { label: 'Misc', items: projects.filter((p) => p.type !== 'dev') }
    ].filter(({ items }) => items.length > 0)
  );
</script>

<section aria-labelledby="projects-heading">
  <h2 id="projects-heading" class="sr-only">Projects</h2>

  {#each groups as { label, items }, i (label)}
    <div class={i > 0 ? 'mt-20 md:mt-24' : ''}>
      <header class="border-b border-foreground pb-3">
        <h3 class="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
          {label}
        </h3>
      </header>
      <ol>
        {#each items as project (project.title)}
          <Card {project} />
        {/each}
      </ol>
    </div>
  {/each}
</section>
