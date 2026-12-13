import express from "express";


import actionRoute from "./action-route";
import productRoute from "./product-route";
import roleRoute from "./role-route";
import userRoute from "./user-route";

const router = express.Router();


router.use("/action", actionRoute);
router.use("/product", productRoute);
router.use("/role", roleRoute);
router.use("/user", userRoute);

export default router;
