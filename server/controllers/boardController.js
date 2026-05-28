const Board = require("../models/Board");
const User = require("../models/User");

const createBoard = async (req, res) => {
  try {
    const { name } = req.body;

    // check board name
    if (!name) {
      return res.status(400).json({
        message: "Board name is required",
      });
    }

    // create board
    const board = await Board.create({
      name,
      owner: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json(board);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getBoards = async (req, res) => {
  try {
    const boards = await Board.find({
      members: req.user._id,
    });

    res.status(200).json(boards);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const inviteMember = async (
  req,
  res
) => {
  try {
    const { email } = req.body;

    // find board
    const board =
      await Board.findById(
        req.params.boardId
      );

    if (!board) {
      return res.status(404).json({
        message: "Board not found",
      });
    }

    // find user
    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // already member
    if (
      board.members.includes(
        user._id
      )
    ) {
      return res.status(400).json({
        message:
          "User already member",
      });
    }

    // add member
    board.members.push(user._id);

    await board.save();

    res.status(200).json({
      message:
        "Member invited successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createBoard,
  getBoards,
  inviteMember,
};