import axios from "axios";

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: any = null) => {
  failedQueue.forEach((process) => {
    if (error) process.reject(error);
    else process.resolve(token);
  });

  failedQueue = [];
};
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 || originalRequest._retry) {
      console.error("API Error:", error);
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(() => axiosClient(originalRequest));
    }

    isRefreshing = true;

    try {
      await axiosClient.post("/users/refresh-token");

      isRefreshing = false;
      processQueue(null, true);

      return axiosClient(originalRequest);
    } catch (error) {
      isRefreshing = false;

      processQueue(error, null);

      window.location.href = "/login";

      return Promise.reject(error);
    }
  }
);
