import axios from "axios";

const PYTHON_URL = "http://127.0.0.1:8000";

export const callPythonAPI = async (endpoint, data) => {
  try {
    const response = await axios.post(`${PYTHON_URL}/${endpoint}`, data);
    return response.data;
  } catch (err) {
    console.error(`❌ Python API error (${endpoint}):`, err.response?.data || err.message);
    throw new Error(`Python backend error: ${err.response?.data?.error || err.message}`);
  }
};
