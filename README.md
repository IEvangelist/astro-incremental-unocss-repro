# astro-incremental-unocss-repro

Minimal reproduction: `experimental.incrementalBuild` restores a cached page that links a
stylesheet the new build no longer emits when the stylesheet is generated after Vite's
`transform` step (UnoCSS).

```sh
npm install
npm run repro
```

`repro.mjs` builds twice. Between builds only `src/pages/index.astro` changes (it gains a new
UnoCSS utility class). `/reference/alpha/` has an unchanged `cacheKey` and unchanged sources, so it
is restored from the incremental cache, but UnoCSS's shared stylesheet changed content and hash.

Observed with astro 7.4.13, unocss 66.7.5, Node 26.13.0:

```
build 1  /index.html        -> [ '_astro/compiler.DbZHn-OD.css' ]
build 1  /reference/alpha/  -> [ '_astro/compiler.DbZHn-OD.css' ]
build 2  /index.html        -> [ '_astro/compiler.CH18mwDs.css' ]
build 2  /reference/alpha/  -> [ '_astro/compiler.DbZHn-OD.css' ]
         dist/_astro/compiler.DbZHn-OD.css exists? false
```
