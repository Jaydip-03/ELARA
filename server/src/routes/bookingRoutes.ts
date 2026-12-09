import { Router } from "express";
import {
  createBooking,
  getUserBookings,
  validateInviteCode,
} from "../controllers/bookingController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", createBooking);
router.post("/validate-invite", validateInviteCode);
router.get("/user/my-bookings", authenticateToken, getUserBookings);
export default router;
