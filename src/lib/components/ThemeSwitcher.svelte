<script lang="ts">
  import { mode, setMode } from 'mode-watcher';

  const nextMode = $derived(mode.current === 'dark' ? 'light' : 'dark');
  const tooltip = $derived(nextMode === 'light' ? 'Let there be light' : 'Let there be darkness');
  const toggle = () => setMode(nextMode);

  $effect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if (e.key === 't' && !typing) toggle();
    };

    window.addEventListener('keydown', onKeydown);
    return () => window.removeEventListener('keydown', onKeydown);
  });
</script>

{#if mode.current}
  <div class="group relative flex items-center">
    <div
      id="theme-switcher-tooltip"
      role="tooltip"
      class="pointer-events-none absolute right-full mr-3 flex translate-x-1 items-center gap-1.5 rounded-xl border border-foreground/25 bg-background/90 px-2 py-1 font-mono text-[10px] tracking-[0.15em] whitespace-nowrap uppercase opacity-0 backdrop-blur transition-[opacity,transform] duration-200 ease-in-out group-hover:translate-x-0 group-hover:opacity-100 group-hover:delay-200 group-has-[:focus-visible]:translate-x-0 group-has-[:focus-visible]:opacity-100"
    >
      {tooltip}
      <kbd class="rounded-[3px] bg-foreground/10 px-1.5 py-0.5 font-mono text-[9px]">T</kbd>
    </div>

    <button
      id="theme-switcher"
      aria-label="Switch to {nextMode} mode"
      aria-describedby="theme-switcher-tooltip"
      onclick={toggle}
      class="flex items-center justify-center rounded-full bg-primary p-2 text-primary-foreground transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <svg
        class="size-4 stroke-current"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
        />
      </svg>
    </button>
  </div>
{/if}
