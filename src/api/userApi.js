import axios from "axios";

export const fetchUsers = async (search = "", page = 1) => {
  const res = await axios.get(
    `https://dummyjson.com/users/search?q=${search}&limit=10&skip=${(page - 1) * 10}`
  );
  return res.data;
};