import { Router } from "express";
import {
  RegisterUser,
  Login,
  LogOut,
  updateUserDetails,
  UpdatedUserAvatar,
  UpdateUserCover,
  getCurrentUser,
  newRefreshToken,
  ChangePassword,
} from "../controllers/user.controllers.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.route("/register").post(
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  RegisterUser
);

userRouter.route("/login").post(Login);
userRouter.route("/logout").post(verifyJWT, LogOut);
userRouter.route("/refresh-token").post(newRefreshToken);

userRouter.route("/change-password").post(verifyJWT, ChangePassword);
userRouter.route("/user").get(verifyJWT, getCurrentUser);
userRouter.route("/update-account").patch(verifyJWT, updateUserDetails);

userRouter
  .route("/avatar")
  .patch(verifyJWT, upload.single("avatar"), UpdatedUserAvatar);
userRouter
  .route("/cover-image")
  .patch(verifyJWT, upload.single("coverImage"), UpdateUserCover);

export default userRouter;
