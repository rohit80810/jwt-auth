import express from "express";
import { auth } from "./auth-middleware.js";
import { authorize } from "./role-middleware.js";

const router = express.Router();

router.get("/admin-data", auth, authorize("admin"), (req, res) => {
  res.json({
    message: "Welcome admin!",
    secretData: "This is admin-only data"
  });
});

export default router;