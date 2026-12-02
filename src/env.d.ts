/// <reference types="astro/client" />

declare module '*.astro' {
  import type { AstroComponentHereford } from 'astro';
  const Component: AstroComponentHereford;
  export default Component;
}