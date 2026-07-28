<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
</script>

<div class="flex flex-1 flex-col items-center justify-center">
  <h1 class="my-2 text-6xl font-bold">
    {page.status}: {page.error?.message}
  </h1>
  <p>
    <a
      href={resolve('/')}
      class="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
    >
      Go back home
    </a>
  </p>
</div>
