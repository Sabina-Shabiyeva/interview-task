import axios from "axios";
import type { User } from "../types/UserCard";

const USERS_API_URL = "https://jsonplaceholder.typicode.com/users";

export async function fetchUsers(): Promise<User[]> {
  try {
    const response = await axios.get<User[]>(USERS_API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}

export const getAvatarUrl = (email: string): string => {
  return `https://i.pravatar.cc/150?u=${email}`;
};
