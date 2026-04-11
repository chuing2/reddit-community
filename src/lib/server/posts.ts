import { nanoid } from 'nanoid';
import { readJsonFile, writeJsonFile } from './data';
import type { Post } from '$lib/types';

const FILENAME = 'posts.json';

export async function getPostsByCategory(categoryId: string): Promise<Post[]> {
  const posts = await readJsonFile<Post>(FILENAME);
  return posts
    .filter((p) => p.categoryId === categoryId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPostById(id: string): Promise<Post | undefined> {
  const posts = await readJsonFile<Post>(FILENAME);
  return posts.find((p) => p.id === id);
}

export async function updatePost(id: string, title: string, content: string): Promise<Post> {
  const posts = await readJsonFile<Post>(FILENAME);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    throw new Error('게시물을 찾을 수 없습니다.');
  }

  posts[index] = { ...posts[index], title: title.trim(), content: content.trim() };
  await writeJsonFile(FILENAME, posts);

  return posts[index];
}

export async function deletePost(id: string): Promise<void> {
  const posts = await readJsonFile<Post>(FILENAME);
  const filtered = posts.filter((p) => p.id !== id);
  await writeJsonFile(FILENAME, filtered);
}

export async function searchPosts(query: string): Promise<Post[]> {
  const posts = await readJsonFile<Post>(FILENAME);
  const lowerQuery = query.toLowerCase();
  return posts
    .filter(
      (p) =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.content.toLowerCase().includes(lowerQuery)
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createPost(
  categoryId: string,
  title: string,
  content: string
): Promise<Post> {
  const posts = await readJsonFile<Post>(FILENAME);

  const post: Post = {
    id: nanoid(),
    categoryId,
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString()
  };

  posts.push(post);
  await writeJsonFile(FILENAME, posts);

  return post;
}
