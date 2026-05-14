import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

/**
 * @description Update the user's Gemini API Key
 */
export const updateApiKey = async (apiKey) => {
    const response = await api.put("/api/user/api-key", { apiKey });
    return response.data;
};
