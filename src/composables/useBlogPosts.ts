import { ref } from 'vue'
import blogPosts from 'virtual:blog-catalog'

// 目录在构建时确定。索引沿用 JSON 顺序，上一篇/下一篇不假定 ID 连续。
const selectedCategory = ref('全部')
const positions = new Map<number, number>()
const categories = new Map<string, typeof blogPosts>()
for (const [i, post] of blogPosts.entries()) {
  positions.set(post.id, i)
  let group = categories.get(post.category)
  if (!group) categories.set(post.category, group = [])
  group.push(post)
}
const uniqueCategories = [...categories.keys()]

function getPostById(id: number, offset = 0) {
  const index = positions.get(id)
  return index === undefined ? null : blogPosts[index + offset] ?? null
}

export async function loadArticle(id: number) {
  const post = getPostById(id)
  return post ? (await post.load()).default : undefined
}

export function useBlogPosts() {
  return {
    blogPosts, selectedCategory, uniqueCategories, getPostById,
    getPrevPost: (id: number) => getPostById(id, -1),
    getNextPost: (id: number) => getPostById(id, 1),
    filterByCategory: (category: string) =>
      category === '全部' ? blogPosts : categories.get(category) ?? [],
  }
}
