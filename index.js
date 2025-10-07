import { pathToTree } from 'to-path-tree'

const paths = [
  "features/step_definitions/healthcheck-steps.ts",
  "features/healthcheck.feature",
  // NOTE: When including this file path, runtime error occurs
  // ".gitignore",
  "README.md",
  "cucumber.js",
  "package-lock.json",
  "package.json",
]

const tree = pathToTree(paths)

console.dir(tree)
