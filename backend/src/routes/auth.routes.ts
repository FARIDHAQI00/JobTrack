import { Router } from "express";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/me", requireAuth, (req, res) => {
  res.status(200).json({
    data: {
      user: req.user,
    },
  });
});

export default router;
