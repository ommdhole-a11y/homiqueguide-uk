import { blogCategories } from "./blog-categories";
import { ukPostsA } from "./blogPostsA";
import { ukPostsB } from "./blogPostsB";

// Full articles live in blogPostsA.js and blogPostsB.js (rewritten December 2026).
export const blogPosts = [...ukPostsA, ...ukPostsB];

export function getAllPosts() {
  return blogPosts;
}

export function getPostsByCategory(categorySlug) {
  return blogPosts.filter((post) => post.category === categorySlug);
}

export function getPostBySlug(categorySlug, slug) {
  return blogPosts.find(
    (post) => post.category === categorySlug && post.slug === slug
  );
}

export function getCategoryName(slug) {
  return blogCategories.find((c) => c.slug === slug)?.name ?? slug;
}
