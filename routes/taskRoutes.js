const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// ADD TASK
router.post("/", async (req, res) => {
  const { userId, title, deadline } = req.body;
  const task = new Task({ userId, title, deadline });
  await task.save();
  res.json({ message: "Task added" });
});

// GET TASKS
router.get("/:userId", async (req, res) => {
  const tasks = await Task.find({ userId: req.params.userId });
  res.json(tasks);
});

// UPDATE STATUS
router.put("/:id", async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  });
  res.json({ message: "Task updated" });
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;