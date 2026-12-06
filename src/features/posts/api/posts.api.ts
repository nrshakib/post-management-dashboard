import api from "../../../lib/axios";
import type { Post } from "../types/post.types";

export const getPosts = async (): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts");

  return response.data;
};
