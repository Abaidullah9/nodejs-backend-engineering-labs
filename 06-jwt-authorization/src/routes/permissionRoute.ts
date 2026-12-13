import express from "express";
import permissionController from "../controllers/permissionController";
const router = express.Router();

router.post('/',permissionController.createPermission)
router.get('/:name',permissionController.getPermissionByName);
export default router;