import { Router } from "express";
import permissionRoute from "./permissionRoute";
const router = Router();

router.use("/",permissionRoute)
export default router;
