import axios from 'axios';

const BASE_URL = 'http://localhost:3001/todo';

export const getTodos = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const createTodo = async (title: string) => {
  const res = await axios.post(BASE_URL, { title });
  return res.data;
};

export const updateTodo = async (id: number, completed: boolean) => {
  const res = await axios.patch(`${BASE_URL}/${id}`, { completed });
  return res.data;
};

export const deleteTodo = async (id: number) => {
  const res = await axios.delete(`${BASE_URL}/${id}`);
  return res.data;
};
