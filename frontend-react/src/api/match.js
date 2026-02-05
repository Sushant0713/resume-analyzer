import axios from "axios";

const API_URL = "http://localhost:5000/api/match";

export const matchResume = async (file, jobDescription, domain) => {
  const formData = new FormData();
  formData.append("resume", file);
  formData.append("jd", jobDescription);
  if (domain) {
    formData.append("domain", domain);
  }

  const res = await axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};
