import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/userApi";

export const useUsers = (search, page) => {
  return useQuery({
    queryKey: ["users", search, page],
    queryFn: () => fetchUsers(search, page),
    keepPreviousData: true,
  });
};