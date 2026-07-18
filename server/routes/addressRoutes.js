import express from "express";
import {
  createAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  nearestStore,
} from "../controllers/addressController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/address", authenticate, createAddress);
router.get("/address", authenticate, getAddresses);
router.put("/address/:id", authenticate, updateAddress);
router.delete("/address/:id", authenticate, deleteAddress);
router.put("/address/default/:id", authenticate, setDefaultAddress);
router.post("/address/nearest-store", authenticate, nearestStore);

export default router;
