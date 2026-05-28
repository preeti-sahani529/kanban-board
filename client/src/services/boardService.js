import API from "./api";

export const createBoardAPI = async (
  boardData,
  token
) => {
  const response = await API.post(
    "/boards",
    boardData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getBoardsAPI = async (token) => {
  const response = await API.get(
    "/boards",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const inviteMemberAPI =
  async (
    boardId,
    email,
    token
  ) => {
    const response = await API.post(
      `/boards/invite/${boardId}`,
      { email },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  };