const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createBoard,
  getBoards,
  inviteMember,
} = require("../controllers/boardController");

router.post("/", protect, createBoard);

router.get("/", protect, getBoards);
router.post(
  "/invite/:boardId",
  protect,
  inviteMember
);

module.exports = router;