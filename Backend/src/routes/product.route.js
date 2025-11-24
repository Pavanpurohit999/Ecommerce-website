import { Router } from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  TogglePublishStatus,
} from "../controllers/product.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const productRouter = Router();

productRouter
  .route("/create-product")
  .post(verifyJWT, upload.single("image"), createProduct);

productRouter.route("/").get(getAllProducts);

productRouter.route("/product/:productId").get(getProductById);

productRouter
  .route("/update/:productId")
  .patch(verifyJWT, upload.single("image"), updateProduct);

productRouter.route("/delete/:productId").post(verifyJWT, deleteProduct);

productRouter
  .route("/ToggleStatus/:productId")
  .patch(verifyJWT, TogglePublishStatus);

export default productRouter;
