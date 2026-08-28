<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
</script>

<div class="grid min-h-dvh content-center justify-items-center gap-4 text-center">
  <p class="font-mono text-xs tracking-[0.3em] text-sound uppercase">oops, wrong turn</p>
  <h1 class="text-7xl font-medium tracking-tight md:text-8xl">
    {page.status}
  </h1>
  <p class="text-muted-foreground">{page.error?.message}</p>
  <p>
    <a
      href={resolve('/')}
      class="font-mono text-xs tracking-[0.2em] uppercase underline underline-offset-4 hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      ← Back home
    </a>
  </p>
</div>
