#!/usr/bin/env node
/**
 * Fails when a post uses a tag that is not in lib/taxonomy.json, or has no tags.
 * Reads frontmatter with the same YAML parser contentlayer uses. Run: pnpm check:tags
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { parse } from 'yaml'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const allowed = new Set(
  Object.keys(JSON.parse(fs.readFileSync(path.join(root, 'lib', 'taxonomy.json'), 'utf8')).tags)
)
const postsDir = path.join(root, 'content', 'posts')

const problems = []
for (const file of fs
  .readdirSync(postsDir)
  .filter(f => f.endsWith('.mdx'))
  .sort()) {
  const source = fs.readFileSync(path.join(postsDir, file), 'utf8')
  const match = source.match(/^---\n([\s\S]*?)\n---/)
  if (!match) {
    problems.push(`${file}: no frontmatter`)
    continue
  }
  let data
  try {
    data = parse(match[1])
  } catch (error) {
    problems.push(`${file}: frontmatter is not valid YAML (${error.message.split('\n')[0]})`)
    continue
  }
  const tags = data.tags ?? []
  if (!tags.length) {
    problems.push(`${file}: no tags`)
  }
  for (const tag of tags) {
    if (!allowed.has(tag)) {
      problems.push(`${file}: unknown tag '${tag}'`)
    }
  }
}

if (problems.length) {
  console.error(`Tag check failed — allowed tags: ${[...allowed].join(', ')}\n`)
  console.error(problems.map(p => `  - ${p}`).join('\n'))
  process.exit(1)
}
console.log(
  `Tag check passed: ${fs.readdirSync(postsDir).filter(f => f.endsWith('.mdx')).length} posts.`
)
