import { api } from "./axios";
import { User } from "../types/user";

export interface PaginatedUsers {
  content: User[];
  totalPages: number;
  totalElements: number;
}

export const getUsers = async (
  page: number,
  search: string
): Promise<PaginatedUsers> => {
  const res = await api.get("/users", {
    params: { page, search }
  });
  return res.data;
};

export const createUser = async (data: Partial<User>) => {
  const res = await api.post("/users", data);
  return res.data;
};

export const updateUser = async (
  id: string,
  data: Partial<User>
) => {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: string) => {
  await api.delete(`/users/${id}`);
};