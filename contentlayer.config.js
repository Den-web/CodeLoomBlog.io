import { defineDocumentType, makeSource } from 'contentlayer/source-files'
// contentlayer 0.3 is on unified 10, which needs remark-gfm 3; react-markdown (CV) keeps remark-gfm 4.
import remarkGfm from 'remark-gfm-v3'

/** @type {import('contentlayer/source-files').ComputedFields} */
const computedFields = {
  slug: {
    type: 'string',
    resolve: doc => `/${doc._raw.flattenedPath}`,
  },
  slugAsParams: {
    type: 'string',
    resolve: doc => doc._raw.flattenedPath.split('/').slice(1).join('/'),
  },
}

export const Page = defineDocumentType(() => ({
  name: 'Page',
  filePathPattern: `pages/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string',
      required: true,
    },
    description: {
      type: 'string',
    },
  },
  computedFields,
}))

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `posts/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string',
      required: true,
    },
    description: {
      type: 'string',
    },
    date: {
      type: 'date',
      required: true,
    },
    tags: {
      type: 'list',
      of: { type: 'string' },
      default: [],
    },
    featured: {
      type: 'boolean',
      default: false,
    },
    popularityScore: {
      type: 'number',
      default: 0,
    },
    linkedinUrl: {
      type: 'string',
    },
    linkedinReactions: {
      type: 'number',
    },
    linkedinComments: {
      type: 'number',
    },
    linkedinDiscovery: {
      type: 'string',
    },
    instagramUrl: {
      type: 'string',
    },
    series: {
      type: 'string',
    },
    seriesOrder: {
      type: 'number',
    },
    blogFirst: {
      type: 'boolean',
      default: false,
    },
    linkedinMirror: {
      type: 'boolean',
      default: false,
    },
  },
  computedFields,
}))

export default makeSource({
  contentDirPath: './content',
  documentTypes: [Post, Page],
  // GFM: tables, strikethrough, task lists, autolinks — Markdown tables rendered as raw '|' text without it.
  mdx: { remarkPlugins: [remarkGfm] },
})
