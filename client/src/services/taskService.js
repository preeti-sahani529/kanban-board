import API from "./api";

export const getTasksAPI = async (
  listId,
  token
) => {
  const response = await API.get(
    `/tasks/${listId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const createTaskAPI = async (
  taskData,
  token
) => {
  const response = await API.post(
    "/tasks",
    taskData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const updateTaskAPI = async (
  taskId,
  updatedData,
  token
) => {
  const response = await API.patch(
    `/tasks/${taskId}`,
    updatedData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const deleteTaskAPI = async (
  taskId,
  token
) => {
  const response = await API.delete(
    `/tasks/${taskId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};