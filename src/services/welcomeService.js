import axiosInstance from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const fetchWelcomeMessage = async () => {
  const response = await axiosInstance.get(endpoints.WELCOME);
  return response.data;
};
