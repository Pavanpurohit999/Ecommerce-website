import { axiosClient } from "@/lib/axiosClient";

export interface AuthUser {
  _id: string;
  username: string;
  fullName: string;
  email: string;
  avatar: string;
  coverImage: string;
}

export const registerUser = async (payload: FormData | any) => {
  const response = await axiosClient.post("/users/register", payload, {
    headers:
      payload instanceof FormData
        ? { "Content-Type": "multipart/form-data" }
        : {},
  });
  return response.data.data;
};

export const LoginUser = async (payload: {
  username?: string;
  email?: string;
  password: string;
}) => {
  const response = await axiosClient.post("/users/login", payload);
  return response.data.data;
};

export const LogoutUser = async () => {
  const res = await axiosClient.post("/users/logout");
  return res.data;
};

export const fetchCurrentUser = async (): Promise<AuthUser | null> => {
  const res = await axiosClient.get("/users/user");
  return res.data?.data ?? null;
};

export const refreshToken = async () => {
  const res = await axiosClient.post("/users/refresh-token");
  return res.data;
};

export const updateUserDetails = (payload: {
  fullName: string;
  email: string;
}) => {
  return axiosClient.patch("/users/update-account", payload);
};

export const updateAvatar = (formData: FormData) => {
  return axiosClient.patch("/users/avatar", formData);
};

export const updateCoverImage = (formData: FormData) => {
  return axiosClient.patch("/users/cover-image", formData);
};

export const changePassword = (payload: {
  oldpassword: string;
  newPassword: string;
}) => {
  return axiosClient.post("/users/change-password", payload);
};
