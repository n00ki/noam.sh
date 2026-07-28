<script lang="ts">
  import { page } from '$app/state';

  interface Props {
    title?: string;
    description?: string;
  }

  let { title, description = 'Life Enthusiast on an Entrepreneurial Journey' }: Props = $props();

  const siteName = 'Noam Shemesh';
  const siteUrl = 'https://noam.sh';
  const metaWide =
    'https://res.cloudinary.com/nshemesh/image/upload/v1710746827/noamshemesh.com/meta_wide.png';
  const metaSquare =
    'https://res.cloudinary.com/nshemesh/image/upload/v1710746830/noamshemesh.com/meta_square.png';

  let displayTitle = $derived(title ? `${title} | ${siteName}` : siteName);
  let canonicalUrl = $derived(new URL(page.url.pathname, siteUrl).href);
</script>

<svelte:head>
  <title>{displayTitle}</title>
  <meta name="title" content={displayTitle} />
  <meta name="description" content={description} />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={canonicalUrl} />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:title" content={displayTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={metaSquare} />
  <meta property="og:image:alt" content={siteName} />
  <meta property="og:locale" content="en_US" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={displayTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={metaWide} />
  <meta name="twitter:image:alt" content={siteName} />
</svelte:head>
