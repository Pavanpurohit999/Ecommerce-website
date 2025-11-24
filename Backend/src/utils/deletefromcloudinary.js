import ApiError from "./ApiError.js";
import cloudinary from "cloudinary";
const deletefromcloudinary = async (LocalFilePath) => {
  if (!LocalFilePath) {
    throw new ApiError(401, "Invalid file or path");
  }
  const parts = LocalFilePath.split("/");
  const filename = parts.pop();
  const publicId = filename.split(".")[0];
  await cloudinary.uploader.destroy(publicId);
};

export default deletefromcloudinary;
