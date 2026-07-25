import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '孙宇昂的安全博客',
  description: 'CTF Writeups · 漏洞研究 · 安全开发 · AI+安全',
  lang: 'zh-CN',
  lastUpdated: true,
  base: '/my-blog/',
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/' },
      { text: '关于', link: '/about' },
    ],

    sidebar: {
      '/posts/': [
        {
          text: '文章分类',
          items: [
            { text: '全部文章', link: '/posts/' },
            { text: 'CTF Writeups', link: '/posts/tags/ctf' },
            { text: '漏洞研究', link: '/posts/tags/vuln' },
            { text: '代码审计', link: '/posts/tags/code-audit' },
            { text: '工具开发', link: '/posts/tags/tools' },
            { text: 'AI+安全', link: '/posts/tags/ai-security' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com' },
    ],

    footer: {
      message: '🌸 Powered by VitePress & Love',
      copyright: 'Copyright © 2025 孙宇昂 | 二次元最高！✨',
    },

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/suang-promax/my-blog/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium',
      },
    },
  },
})
