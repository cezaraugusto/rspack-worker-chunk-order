# rspack-worker-chunk-order

two workers swap their chunk ids when the same project is built in another folder

```bash
npm install
npm test
```

`npm test` copies `src` into twelve folders, builds each with `@rspack/core` 2.3.3 and `chunkIds: "natural"`, and prints which worker `0.js` holds

```
folder-0   0.js holds two.js
folder-1   0.js holds two.js
folder-4   0.js holds one.js
folder-5   0.js holds one.js

differs by folder
```

it exits 1 while the order follows the folder and 0 once every folder agrees
