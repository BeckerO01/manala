import base from '/home/user/manala/vite.config.js';
const ext = ['gsap', 'gsap/ScrollTrigger', 'gsap/CustomEase', 'gsap/SplitText', 'lenis'];
const input = base.build.rollupOptions.input;
export default { ...base, root: '/home/user/manala', base: './', build: { outDir: '/tmp/preview-dist', emptyOutDir: true, rolldownOptions: { input, external: ext }, rollupOptions: { input, external: ext } } };
