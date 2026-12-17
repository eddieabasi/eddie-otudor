import type { Plugin } from 'vite'
import { site } from './src/data/site.ts'

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function absoluteUrl(siteUrl: string, path: string): string {
  const origin = siteUrl.replace(/\/+$/, '')
  if (/^https?:\/\//i.test(path)) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${origin}${normalized}`
}

export function shareMetaPlugin(): Plugin {
  return {
    name: 'eddie-share-meta',
    transformIndexHtml(html) {
      const { share, name, title, email, github, linkedin, x } = site
      const pageUrl = absoluteUrl(share.siteUrl, '/')
      const imageUrl = absoluteUrl(share.siteUrl, share.imagePath)
      const xHandle = share.xHandle.replace(/^@/, '')

      const tags = [
        `<title>${escapeAttr(share.pageTitle)}</title>`,
        `<meta name="description" content="${escapeAttr(share.description)}" />`,
        `<meta name="author" content="${escapeAttr(name)}" />`,
        `<link rel="canonical" href="${escapeAttr(pageUrl)}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${escapeAttr(name)}" />`,
        `<meta property="og:locale" content="en_US" />`,
        `<meta property="og:url" content="${escapeAttr(pageUrl)}" />`,
        `<meta property="og:title" content="${escapeAttr(share.pageTitle)}" />`,
        `<meta property="og:description" content="${escapeAttr(share.description)}" />`,
        `<meta property="og:image" content="${escapeAttr(imageUrl)}" />`,
        `<meta property="og:image:secure_url" content="${escapeAttr(imageUrl)}" />`,
        `<meta property="og:image:type" content="${escapeAttr(share.imageType)}" />`,
        `<meta property="og:image:width" content="${share.imageWidth}" />`,
        `<meta property="og:image:height" content="${share.imageHeight}" />`,
        `<meta property="og:image:alt" content="${escapeAttr(share.imageAlt)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:site" content="@${escapeAttr(xHandle)}" />`,
        `<meta name="twitter:creator" content="@${escapeAttr(xHandle)}" />`,
        `<meta name="twitter:title" content="${escapeAttr(share.pageTitle)}" />`,
        `<meta name="twitter:description" content="${escapeAttr(share.description)}" />`,
        `<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`,
        `<meta name="twitter:image:alt" content="${escapeAttr(share.imageAlt)}" />`,
        `<meta itemprop="name" content="${escapeAttr(share.pageTitle)}" />`,
        `<meta itemprop="description" content="${escapeAttr(share.description)}" />`,
        `<meta itemprop="image" content="${escapeAttr(imageUrl)}" />`,
      ]

      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name,
        jobTitle: title,
        url: pageUrl,
        email,
        sameAs: [github, linkedin, x],
        image: imageUrl,
        description: share.description,
      }

      const block = [
        '<!-- share-meta:start -->',
        ...tags,
        `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
        '<!-- share-meta:end -->',
      ].join('\n    ')

      if (html.includes('<!-- share-meta:start -->')) {
        return html.replace(
          /<!-- share-meta:start -->[\s\S]*?<!-- share-meta:end -->/,
          block,
        )
      }

      return html.replace('</head>', `    ${block}\n  </head>`)
    },
  }
}
