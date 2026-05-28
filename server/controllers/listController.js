const List = require("../models/List");
const createList = async (req, res) => {
  try {
    const { title, boardId, position } = req.body;

    if (!title || !boardId) {
      return res.status(400).json({
        message: "Title and boardId required",
      });
    }

    const list = await List.create({
      title,
      board: boardId,
      position,
    });

    res.status(201).json(list);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getLists = async (req, res) => {
  try {
    const lists = await List.find({
      board: req.params.boardId,
    }).sort({ position: 1 });

    res.status(200).json(lists);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createList,
  getLists,
};