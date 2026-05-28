import API from "./api";

export const getListsAPI = async (
  boardId,
  token
) => {
  const response = await API.get(
    `/lists/${boardId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};