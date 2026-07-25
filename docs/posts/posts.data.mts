import { createContentLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  tags: string[]
  excerpt: string
}

export default createContentLoader('posts/*.md', {
  excerpt: true,
  transform(raw): Post[] {
    return raw
      .filter(page => page.url !== '/posts/')
      .map(page => ({
        title: page.frontmatter.title,
        url: page.url,
        date: page.frontmatter.date || '',
        tags: page.frontmatter.tags || [],
        excerpt: page.frontmatter.excerpt || page.excerpt || '',
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  },
})
