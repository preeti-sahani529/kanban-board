const Task = require("../models/Task");
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      dueDate,
      listId,
      boardId,
      position,
    } = req.body;

    if (!title || !listId || !boardId) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    const task = await Task.create({
      title,
      description,
      dueDate,
      list: listId,
      board: boardId,
      position,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      list: req.params.listId,
    })
    .populate("assignedTo", "name email")
    .sort({ position: 1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Task deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};