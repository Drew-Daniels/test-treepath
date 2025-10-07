# `to-path-tree` Bug Repro

Clone reproduction repro and install dependencies:

```bash
git clone https://github.com/Drew-Daniels/test-treepath
cd test-treepath || exit
pnpm i
```

Test with `.gitignore` line in `index.js` _uncommented_ out:

```bash
node index.js
```

Error should say something like:

```console
❯ node index.js
file:///Users/drew/projects/test-treepath/node_modules/.pnpm/to-path-tree@1.2.3/node_modules/to-path-tree/dist/index.js:28
      const [filename, ext] = getFileNameAndExt(part, sep);
                              ^

TypeError: getFileNameAndExt is not a function or its return value is not iterable
    at parsePath (file:///Users/drew/projects/test-treepath/node_modules/.pnpm/to-path-tree@1.2.3/node_modules/to-path-tree/dist/index.js:28:31)
    at pathToTree (file:///Users/drew/projects/test-treepath/node_modules/.pnpm/to-path-tree@1.2.3/node_modules/to-path-tree/dist/index.js:97:5)
    at file:///Users/drew/projects/test-treepath/index.js:14:14
    at ModuleJob.run (node:internal/modules/esm/module_job:329:25)
    at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:644:26)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)

Node.js v22.17.1
```

Test with `.gitignore` line in `index.js` _commented_ out:

```bash
node index.js

# Verify no runtime error occurs
```
