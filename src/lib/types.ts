export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Post {
  id: string;
  categoryId: string;
  title: string;
  content: string;
  createdAt: string;
}
