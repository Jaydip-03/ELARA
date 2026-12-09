import { Router } from "express";
import {
  createDestination,
  getDestinationBySlug,
  getDestinations,
} from "../controllers/destinationController.js";

const router = Router();

router.get("/", getDestinations);
router.post("/", createDestination);
router.get("/:slug", getDestinationBySlug);

export default router;