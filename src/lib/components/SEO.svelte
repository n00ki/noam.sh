<script lang="ts">
  // Env Variables
  import { PUBLIC_BASE_URL } from '$env/static/public';

  interface Props {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
  }

  let {
    title,
    description = 'Life Enthusiast on an Entrepreneurial Journey',
    image,
    url = PUBLIC_BASE_URL
  }: Props = $props();

  const metaWide =
    'https://res.cloudinary.com/nshemesh/image/upload/v1710746827/noamshemesh.com/meta_wide.png';
  const metaSquare =
    'https://res.cloudinary.com/nshemesh/image/upload/v1710746830/noamshemesh.com/meta_square.png';

  let displayTitle = $derived(title ? `${title} | Noam Shemesh` : 'Noam Shemesh');
</script>

<svelte:head>
  <!-- Primary tags -->
  <title>{displayTitle}</title>
  <meta name="title" content={displayTitle} />
  <meta name="description" content={description} />
  <meta name="image" content={metaWide} />
  <meta name="robots" content="index, follow" />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={displayTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={metaSquare} />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content={url} />
  <meta property="twitter:title" content={displayTitle} />
  <meta property="twitter:description" content={description} />
  <meta property="twitter:image" content={metaWide} />
</svelte:head>
