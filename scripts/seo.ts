import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

// 构建时生成静态 SEO 产物：robots.txt、sitemap.xml、feed.xml，
// 以及每篇博客的独立静态页面（/blog/ 与 /blog/<id>/，带各自的标题、描述、canonical、OG 与 JSON-LD）。
// 页面被访问时 index.html 里的短路径脚本会把 /blog/<id>/ 转成 /#/blog/<id>，由 SPA 接管交互。

const SITE = 'https://www.continueyn.site'
const AUTHOR = '余诺'
const DESCRIPTION = '余诺的个人作品集与技术博客：全栈开发者，专注前端开发、后端开发与编程竞赛，展示项目作品、技术文章和技能经验。'
const IMAGE = SITE + '/assets/images/user.jpg'

interface Post {
  id: number
  title: string
  excerpt: string
  date: string
  category: string
  readingTime: number
  tags: string[]
  content: string
}

const esc = (value: unknown) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

interface HeadMeta {
  title: string
  description: string
  keywords: string
  url: string
  type: 'website' | 'article'
  extra?: string
  jsonLd: string[]
}

function setHead(html: string, meta: HeadMeta) {
  let h = html
  const put = (pattern: RegExp, tag: string) => {
    h = pattern.test(h) ? h.replace(pattern, () => tag) : h.replace('</head>', () => tag + '\n</head>')
  }
  put(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  put(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(meta.description)}">`)
  put(/<meta name="keywords" content="[^"]*">/, `<meta name="keywords" content="${esc(meta.keywords)}">`)
  put(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(meta.url)}">`)
  put(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${meta.type}">`)
  put(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(meta.url)}">`)
  put(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(meta.title)}">`)
  put(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(meta.description)}">`)
  put(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${IMAGE}">`)
  put(/<meta name="twitter:url" content="[^"]*">/, `<meta name="twitter:url" content="${esc(meta.url)}">`)
  put(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(meta.title)}">`)
  put(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(meta.description)}">`)
  put(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${IMAGE}">`)
  // 保留 index.html 里的站点级 JSON-LD（WebSite + Person），再追加本页自己的结构化数据
  const siteLd = [...h.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map(m => m[0])
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '')
  const headExtra = (meta.extra ? meta.extra + '\n' : '')
    + [...siteLd, ...meta.jsonLd.map(json => `<script type="application/ld+json">${json}</script>`)].join('\n')
  h = h.replace('</head>', () => headExtra + '\n</head>')
  return h
}

function setApp(html: string, inner: string) {
  return html.replace('<div id="app"></div>', () => `<div id="app">${inner}</div>`)
}

function homeStatic(posts: Post[]) {
  const latest = posts.slice(0, 10).map(p =>
    `<li><a href="/blog/${p.id}/">${esc(p.title)}</a> <time datetime="${p.date}">${p.date}</time></li>`).join('\n')
  return `<main class="seo-static">
<h1>余诺的个人作品集 · 星梦·幻生</h1>
<p>${esc(DESCRIPTION)}</p>
<nav aria-label="站点导航">
<ul>
<li><a href="/">首页</a></li>
<li><a href="/blog/">技术博客</a></li>
<li><a href="https://github.com/ContinueYN" rel="me">GitHub</a></li>
</ul>
</nav>
<section>
<h2>最新文章</h2>
<ul>
${latest}
</ul>
<p><a href="/blog/">查看全部 ${posts.length} 篇文章</a></p>
</section>
</main>`
}

function blogListPage(posts: Post[]) {
  const items = posts.map(p => `<li>
<article>
<h2><a href="/blog/${p.id}/">${esc(p.title)}</a></h2>
<p>${esc(p.excerpt)}</p>
<p><time datetime="${p.date}">${p.date}</time> · ${esc(p.category)} · ${p.readingTime} 分钟</p>
</article>
</li>`).join('\n')
  return `<main class="seo-blog-list">
<h1>技术博客</h1>
<p>余诺的技术博客，共 ${posts.length} 篇文章，内容涵盖前端开发、后端开发、性能优化与编程竞赛。</p>
<ul>
${items}
</ul>
</main>`
}

function postPage(post: Post) {
  const tags = post.tags.map(t => `<span>${esc(t)}</span>`).join(' ')
  return `<article class="seo-article">
<nav aria-label="面包屑"><a href="/">首页</a> / <a href="/blog/">技术博客</a> / <span>${esc(post.title)}</span></nav>
<h1>${esc(post.title)}</h1>
<p><time datetime="${post.date}">${post.date}</time> · ${esc(post.category)} · ${post.readingTime} 分钟</p>
${post.content}
<p>${tags}</p>
</article>`
}

function postJsonLd(post: Post) {
  const url = `${SITE}/blog/${post.id}/`
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url + '#article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'zh-CN',
    articleSection: post.category,
    keywords: post.tags.join(','),
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: IMAGE,
    author: { '@type': 'Person', '@id': SITE + '/#person', name: AUTHOR, url: SITE + '/' },
    publisher: { '@type': 'Person', '@id': SITE + '/#person', name: AUTHOR, url: SITE + '/' },
    isPartOf: { '@type': 'Blog', '@id': SITE + '/blog/#blog', name: AUTHOR + '的技术博客' }
  }
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: '技术博客', item: SITE + '/blog/' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url }
    ]
  }
  return [safeJson(article), safeJson(crumbs)]
}

const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

function blogListJsonLd(posts: Post[]) {
  return safeJson({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': SITE + '/blog/#blog',
    url: SITE + '/blog/',
    name: AUTHOR + '的技术博客',
    description: '余诺的技术博客，内容涵盖前端开发、后端开发、性能优化与编程竞赛。',
    inLanguage: 'zh-CN',
    author: { '@type': 'Person', '@id': SITE + '/#person', name: AUTHOR, url: SITE + '/' },
    blogPost: posts.map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE}/blog/${p.id}/`,
      datePublished: p.date
    }))
  })
}

const xmlEsc = (value: unknown) => esc(value).replace(/'/g, '&apos;')

function sitemap(posts: Post[]) {
  const latest = posts[0]?.date || new Date().toISOString().slice(0, 10)
  const entries = [
    `<url><loc>${SITE}/</loc><lastmod>${latest}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
    `<url><loc>${SITE}/blog/</loc><lastmod>${latest}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>`,
    ...posts.map(p => `<url><loc>${SITE}/blog/${p.id}/</loc><lastmod>${p.date}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`)
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`
}

function feed(posts: Post[]) {
  const items = posts.slice(0, 20).map(p => {
    const date = new Date(p.date + 'T00:00:00+08:00').toUTCString()
    return `<item>
<title>${xmlEsc(p.title)}</title>
<link>${SITE}/blog/${p.id}/</link>
<guid isPermaLink="true">${SITE}/blog/${p.id}/</guid>
<pubDate>${date}</pubDate>
<category>${xmlEsc(p.category)}</category>
<description>${xmlEsc(p.excerpt)}</description>
</item>`
  }).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${xmlEsc(AUTHOR)}的技术博客</title>
<link>${SITE}/blog/</link>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<description>${xmlEsc(DESCRIPTION)}</description>
<language>zh-CN</language>
<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`
}

export function seo(): Plugin {
  let outDir = 'dist'
  return {
    name: 'site-seo',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const file = fileURLToPath(new URL('../src/data/blogPosts.json', import.meta.url))
      const posts: Post[] = JSON.parse(readFileSync(file, 'utf8'))
      posts.sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.id - a.id)
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')

      // 首页：注入静态内容与最新文章链接，方便不支持 JS 的爬虫
      writeFileSync(join(outDir, 'index.html'), setApp(html, homeStatic(posts)))

      // 博客列表页 /blog/
      const listDir = join(outDir, 'blog')
      mkdirSync(listDir, { recursive: true })
      writeFileSync(join(listDir, 'index.html'), setApp(setHead(html, {
        title: '技术博客 - ' + AUTHOR + '的个人作品集',
        description: '余诺的技术博客，共 ' + posts.length + ' 篇文章，内容涵盖前端开发、后端开发、性能优化与编程竞赛。',
        keywords: '余诺,技术博客,前端开发,后端开发,Vue,TypeScript,Node.js,编程',
        url: SITE + '/blog/',
        type: 'website',
        jsonLd: [blogListJsonLd(posts)]
      }), blogListPage(posts)))

      // 每篇文章 /blog/<id>/
      for (const post of posts) {
        const dir = join(outDir, 'blog', String(post.id))
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), setApp(setHead(html, {
          title: post.title + ' - ' + AUTHOR + '的博客',
          description: post.excerpt,
          keywords: [...post.tags, AUTHOR, '技术博客'].join(','),
          url: SITE + '/blog/' + post.id + '/',
          type: 'article',
          extra: [
            `<meta property="article:published_time" content="${post.date}">`,
            `<meta property="article:author" content="${AUTHOR}">`,
            `<meta property="article:section" content="${esc(post.category)}">`,
            ...post.tags.map(t => `<meta property="article:tag" content="${esc(t)}">`)
          ].join('\n'),
          jsonLd: postJsonLd(post)
        }), postPage(post)))
      }

      writeFileSync(join(outDir, 'sitemap.xml'), sitemap(posts))
      writeFileSync(join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n')
      writeFileSync(join(outDir, 'feed.xml'), feed(posts))
      console.log('seo: generated robots.txt, sitemap.xml, feed.xml, /blog/ and ' + posts.length + ' post pages')
    }
  }
}
