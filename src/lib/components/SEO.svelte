<script lang="ts">
  import { page } from '$app/state';

  const siteName = 'Noam Shemesh';
  const description = 'I make things for people who make things.';
  const siteUrl = 'https://noam.sh';
  const metaImage = `${siteUrl}/meta.png`;
  const metaImageAlt =
    'Noam Shemesh, product maker, web developer, and music producer illustrated in profile';

  const canonicalUrl = $derived(new URL(page.url.pathname, siteUrl).href);
</script>

<svelte:head>
  <title>{siteName}</title>
  <meta name="title" content={siteName} />
  <meta name="description" content={description} />
  <meta name="author" content={siteName} />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={canonicalUrl} />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:title" content={siteName} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={metaImage} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={metaImageAlt} />
  <meta property="og:locale" content="en_US" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="@n00kis" />
  <meta name="twitter:title" content={siteName} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={metaImage} />
  <meta name="twitter:image:alt" content={metaImageAlt} />
</svelte:head>
