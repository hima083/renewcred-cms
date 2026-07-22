import api from "./api";

export const getAllContent = async () => {
  const res = await api.get("/content");
  return res.data.data;
};

export const getContentByPage = async (page: string) => {
  const res = await api.get(`/content/${page}`);
  return res.data.data;
};

export const createContent = async (data: any) => {
  const res = await api.post("/content", data);
  return res.data;
};

export const updateContent = async (id: string, data: any) => {
  const res = await api.put(`/content/${id}`, data);
  return res.data;
};

export const deleteContent = async (id: string) => {
  const res = await api.delete(`/content/${id}`);
  return res.data;
};