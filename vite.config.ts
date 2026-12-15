import {defineConfig} from 'vite';

// Keep framework and motion bundles independently cacheable.
export default defineConfig({
 build:{
  rolldownOptions:{
   output:{
    codeSplitting:{
     groups:[
      {name:'react-runtime',test:/[\\/]node_modules[\\/](?:react|react-dom|scheduler)[\\/]/},
      {name:'motion-runtime',test:/[\\/]node_modules[\\/](?:motion|framer-motion|motion-dom|motion-utils)[\\/]/},
      {name:'scroll-runtime',test:/[\\/]node_modules[\\/](?:gsap|lenis)[\\/]/}
     ]
    }
   }
  }
 }
});
