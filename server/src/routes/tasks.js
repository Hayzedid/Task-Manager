import express from "express";
import { Task } from "../models/Task.js";
import { requireAuth } from "../middleware/auth.js";
import { ALLOWED_STATUSES, TASK_STATUS } from "../constants.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.sub }).sort({
      createdAt: -1,
    });
    return res.json({ tasks });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description = "", status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const nextStatus = ALLOWED_STATUSES.includes(status)
      ? status
      : TASK_STATUS.TODO;

    const task = await Task.create({
      userId: req.user.sub,
      title: title.trim(),
      description: description.trim(),
      status: nextStatus,
    });

    return res.status(201).json({ task });
  } catch (error) {
    console.error("Error creating task:", error);
    return res.status(500).json({ message: "Failed to create task" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = {};

    if (typeof req.body.title === "string") {
      updates.title = req.body.title.trim();
    }

    if (typeof req.body.description === "string") {
      updates.description = req.body.description.trim();
    }

    if (typeof req.body.status === "string") {
      if (ALLOWED_STATUSES.includes(req.body.status)) {
        updates.status = req.body.status;
      }
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.sub },
      updates,
      { new: true },
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ task });
  } catch (error) {
    console.error("Error updating task:", error);
    return res.status(500).json({ message: "Failed to update task" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.sub,
    });

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task deleted" });
  } catch (error) {
    console.error("Error deleting task:", error);
    return res.status(500).json({ message: "Failed to delete task" });
  }
});

export default router;
