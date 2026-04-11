import { nanoid } from 'nanoid';
import { readJsonFile, writeJsonFile } from './data';
import type { Category } from '$lib/types';

const FILENAME = 'categories.json';

export async function getCategories(): Promise<Category[]> {
  const categories = await readJsonFile<Category>(FILENAME);
  return categories.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createCategory(name: string, description: string): Promise<Category> {
  const categories = await readJsonFile<Category>(FILENAME);

  const category: Category = {
    id: nanoid(),
    name: name.trim(),
    description: description.trim(),
    createdAt: new Date().toISOString()
  };

  categories.push(category);
  await writeJsonFile(FILENAME, categories);

  return category;
}

export async function getCategoryById(id: string): Promise<Category | undefined> {
  const categories = await readJsonFile<Category>(FILENAME);
  return categories.find((c) => c.id === id);
}

export async function categoryExists(name: string): Promise<boolean> {
  const categories = await readJsonFile<Category>(FILENAME);
  return categories.some((c) => c.name.toLowerCase() === name.trim().toLowerCase());
}
