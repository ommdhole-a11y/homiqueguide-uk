import { blogCategories } from "./blog-categories";
import { ukPostsA } from "./blogPostsA";
import { ukPostsB } from "./blogPostsB";
import { ukPostsC } from "./blogPostsC";

// Full articles live in blogPostsA.js, blogPostsB.js and blogPostsC.js (rewritten December 2026).
export const blogPosts = [...ukPostsA, ...ukPostsB, ...ukPostsC];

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
