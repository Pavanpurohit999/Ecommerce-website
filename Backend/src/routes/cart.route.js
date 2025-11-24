import { Router } from "express";

import {
  getCart,
  AddtoCart,
  RemoveFromCart,
  Togglequantity,
  clearCart,
} from "../controllers/cart.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const cartRouter = Router();

cartRouter.route("/").get(verifyJWT, getCart);
cartRouter.route("/add").post(verifyJWT, AddtoCart);
cartRouter.route("/remove/:productId").delete(verifyJWT, RemoveFromCart);
cartRouter.route("/toggle/:productId/:action").patch(verifyJWT, Togglequantity);
cartRouter.route("/clear").delete(verifyJWT, clearCart);

export default cartRouter;
