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
