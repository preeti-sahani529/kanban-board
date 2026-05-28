import {
  useContext,
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import {
  DragDropContext,
  Droppable,
} from "@hello-pangea/dnd";

import { AuthContext } from "../context/AuthContext";

import { getListsAPI } from "../services/listService";

import {
  getTasksAPI,
  createTaskAPI,
  updateTaskAPI,
  deleteTaskAPI,
} from "../services/taskService";

import ListColumn from "../components/ListColumn.jsx";

import socket from "../socket";
import { inviteMemberAPI } from "../services/boardService";

const BoardPage = () => {
  const { id } = useParams();

  const { user } =
    useContext(AuthContext);

  const [lists, setLists] = useState([]);

  const [tasks, setTasks] = useState({});

  // fetch lists and tasks
  const fetchLists = async () => {
    try {
      const listsData = await getListsAPI(
        id,
        user.token
      );

      setLists(listsData);

      const taskMap = {};

      for (const list of listsData) {
        const taskData = await getTasksAPI(
          list._id,
          user.token
        );

        taskMap[list._id] = taskData;
      }

      setTasks(taskMap);
    } catch (error) {
      console.log(error);
    }
  };

  // create task
  const handleCreateTask = async (
    list
  ) => {
    const title = prompt(
      "Enter task title"
    );
    const dueDate = prompt(
  "Enter due date (YYYY-MM-DD)"
);

    if (!title) return;

    try {
      await createTaskAPI(
        {
          title,
          description: "",
          dueDate,
          listId: list._id,
          boardId: id,
          position: 1,
        },
        user.token
      );

      fetchLists();

      socket.emit("task-updated", {
        boardId: id,
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteTask = async (
  taskId
) => {
  try {
    await deleteTaskAPI(
      taskId,
      user.token
    );

    fetchLists();
  } catch (error) {
    console.log(error);
  }
};

const handleEditTask = async (
  task
) => {
  const newTitle = prompt(
    "Edit title",
    task.title
  );

  const newDescription = prompt(
    "Edit description",
    task.description
  );

  if (!newTitle) return;

  try {
    await updateTaskAPI(
      task._id,
      {
        title: newTitle,
        description:
          newDescription,
      },
      user.token
    );

    fetchLists();

    socket.emit("task-updated", {
      boardId: id,
    });
  } catch (error) {
    console.log(error);
  }
};

const handleAssignTask = async (
  task
) => {
  const userId = prompt(
    "Enter User ID"
  );

  if (!userId) return;

  try {
    await updateTaskAPI(
      task._id,
      {
        assignedTo: userId,
      },
      user.token
    );

    fetchLists();

    socket.emit("task-updated", {
      boardId: id,
    });
  } catch (error) {
    console.log(error);
  }
};

const handleInviteMember =
  async () => {
    const email = prompt(
      "Enter member email"
    );

    if (!email) return;

    try {
      await inviteMemberAPI(
        id,
        email,
        user.token
      );

      alert(
        "Member invited successfully"
      );
    } catch (error) {
      alert(
        error.response.data.message
      );
    }
  };
  

  // drag and drop
  const handleDragEnd = async (
    result
  ) => {
    const { destination, source } =
      result;

    if (!destination) return;

    if (
      destination.droppableId ===
        source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const sourceTasks = [
      ...tasks[source.droppableId],
    ];

    const movedTask =
      sourceTasks[source.index];

    sourceTasks.splice(source.index, 1);

    const destTasks =
      source.droppableId ===
      destination.droppableId
        ? sourceTasks
        : [
            ...(tasks[
              destination.droppableId
            ] || []),
          ];

    destTasks.splice(
      destination.index,
      0,
      movedTask
    );

    setTasks({
      ...tasks,
      [source.droppableId]:
        sourceTasks,
      [destination.droppableId]:
        destTasks,
    });

    try {
      await updateTaskAPI(
        movedTask._id,
        {
          list: destination.droppableId,
        },
        user.token
      );

      socket.emit("task-updated", {
        boardId: id,
      });

    } catch (error) {
      console.log(error);
    }
  };

  // initial load
  useEffect(() => {
    if (user) {
      fetchLists();

      socket.emit("join-board", id);
    }
  }, []);

  // realtime updates
  useEffect(() => {
    socket.on(
      "receive-task-update",
      () => {
        fetchLists();
      }
    );

    return () => {
      socket.off(
        "receive-task-update"
      );
    };
  }, []);

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
    
    {/* Top Navbar */}
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 shadow-lg flex justify-between items-center">
      
      <div>
        <h1 className="text-3xl font-bold">
          Kanban Workspace
        </h1>

        <p className="text-sm opacity-80">
          Manage your tasks efficiently
        </p>
      </div>
      <button
          onClick={handleInviteMember}
          className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Invite Member
        </button>
      <button
        onClick={() => window.history.back()}
        className="bg-white text-blue-600 px-4 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
      >
        Back
      </button>
    </div>

    {/* Board Columns */}
    <div className="overflow-x-auto p-6">
      
      <DragDropContext
        onDragEnd={handleDragEnd}
      >
        {/* <div className="flex gap-6 min-w-max"> */}
        <div className="flex gap-28 px-10 py-10 items-start">

          {lists.map((list) => (
  <Droppable
    droppableId={list._id}
    key={list._id}
  >
    {(provided) => (
      <div
        ref={provided.innerRef}
        {...provided.droppableProps}
      >

        

        <ListColumn
          list={list}
          tasks={tasks[list._id] || []}
          onCreateTask={handleCreateTask}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
          onAssignTask={handleAssignTask}
        />

        {provided.placeholder}
      </div>
    )}
  </Droppable>
))}
        </div>
      </DragDropContext>
    </div>
  </div>
);
};

export default BoardPage;