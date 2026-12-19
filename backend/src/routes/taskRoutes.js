
import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  toggleTaskStatus
} from "../controllers/taskController.js";

const router = express.Router();

// All task routes require authentication
router.use(protect);

// Create a task
router.post("/", createTask);

// Get all personal tasks
router.get("/", getTasks);

// Update a task
router.put("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

// Complete or reopen a task
router.patch("/:id/toggle", toggleTaskStatus);

export default router;
