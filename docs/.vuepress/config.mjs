import { viteBundler } from '@vuepress/bundler-vite';
import { defaultTheme } from '@vuepress/theme-default';
import { defineUserConfig } from 'vuepress';

export default defineUserConfig({
  title: 'VuePress fixture',
  bundler: viteBundler({
    viteOptions: { environments: { ssr: { resolve: { noExternal: true } } } },
  }),
  theme: defaultTheme({ notFound: { title: 'VuePress fixture page missing' } }),
});
