// @ts-check
// import { defineConfig } from 'astro/config';

// // https://astro.build/config
// export default defineConfig({
//   site: 'https://shubhchan.github.io',
//   base: '/shubbyy',
//   compressHTML: true,
//   build: {
//     inlineStylesheets: 'auto'
//   }
// });


// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://shubbyy.com',
  redirects: {
    '/about': '/#about',
    '/contact': '/#contact',
  },
  integrations: [react()],
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});
