import axiosConfig from "../api/axiosConfig";

const askAI = async (message) => {
  const response = await axiosConfig.post("/ai/chat", { message });
  return response.data;
};

export default {
  askAI,
};
