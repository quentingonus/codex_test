import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'VitePress fixture',
  cleanUrls: true,
  themeConfig: {
    notFound: { title: 'VitePress fixture page missing' },
  },
});
