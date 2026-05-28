import API from "./api";

export const loginAPI = async (
  userData
) => {
  const response = await API.post(
    "/auth/login",
    userData
  );

  return response.data;
};

export const registerAPI =
  async (userData) => {
    const response =
      await API.post(
        "/auth/register",
        userData
      );

    return response.data;
  };