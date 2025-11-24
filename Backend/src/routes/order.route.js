import { Router } from "express";

import {
  CreateOrder,
  CancelOrder,
  getUserOrder,
  getSingleOrder,
} from "../controllers/order.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const orderRouter = Router();

orderRouter.route("/create").post(verifyJWT, CreateOrder);
orderRouter.route("/cancel/:orderId").delete(verifyJWT, CancelOrder);
orderRouter.route("/orders").get(verifyJWT, getUserOrder);
orderRouter.route("/order/:orderId").get(verifyJWT, getSingleOrder);

export default orderRouter;
