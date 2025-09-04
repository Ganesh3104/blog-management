import express from "express";
import { addComment, getComments, deleteComment } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add a comment to a post
router.post("/:postId", protect, addComment);

// Get all comments for a post
router.get("/:postId", getComments);

// Delete a comment
router.delete("/delete/:commentId", protect, deleteComment);

export default router;
