import axios from "axios";

const API_URL = "http://localhost:5000/api/analysis";

export const saveAnalysis = async (analysisData) => {
  const res = await axios.post(API_URL, analysisData);
  return res.data;
};

export const getAllAnalyses = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getAnalysisById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const deleteAnalysis = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};

export const deleteMultiple = async (ids) => {
  const res = await axios.post(`${API_URL}/delete-multiple`, { ids });
  return res.data;
};
