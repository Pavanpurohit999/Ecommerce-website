import ApiError from "../utils/ApiError.js";
import AsyncHandler from "../utils/AsyncHandler.js";
import { uploadOncloudinary } from "../utils/cloudinary.js";
import ApiResponse from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken";
import deletefromcloudinary from "../utils/deletefromcloudinary.js";
import Product from "../models/product.model.js";
import { isValidObjectId } from "mongoose";

const createProduct = AsyncHandler(async (req, res) => {
  const { title, price, productCategory, quantity, description } = req.body;
  if (!title || !price || !productCategory || !quantity || !description) {
    throw new ApiError(400, "All fields are required");
  }

  const imageLocalPath = req.file.path;
  if (!imageLocalPath) {
    throw new ApiError(404, "Image file is missing");
  }
  const productImage = await uploadOncloudinary(imageLocalPath);

  const productdetails = await Product.create({
    owner: req.user._id,
    title,
    description,
    productCategory,
    quantity,
    price,
    image: productImage.url,
  });

  if (!productdetails) {
    throw new ApiError(500, "Something went wrong while creating product");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, "Product created successfully", productdetails));
});

const getAllProducts = AsyncHandler(async (req, res) => {
  const products = await Product.find().select(
    " title price productCategory image quantity"
  );

  return res
    .status(200)
    .json(new ApiResponse(200, "Successfully fetched all products", products));
});

const getProductById = AsyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!isValidObjectId(productId)) {
    throw new ApiError(400, "productId is not valid or doesn't exist");
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found or doesn't exist");
  }

  res
    .status(200)
    .json(new ApiResponse(200, "Successfully get product by id", product));
});

const updateProduct = AsyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!isValidObjectId(productId)) {
    throw new ApiError(401, "ProductId is invalid");
  }

  const Oldproduct = await Product.findById(productId);

  if (!Oldproduct) {
    throw new ApiError(404, "Product does not exist");
  }

  if (Oldproduct.owner.equals(req.user._id)) {
    const { title, description, price, quantity, productCategory } = req.body;
    const imageLocalPath = req.file?.path;
    const updatedata = {};

    if (title) {
      updatedata.title = title;
    }
    if (description) {
      updatedata.description = description;
    }
    if (price !== undefined) {
      updatedata.price = price;
    }
    if (quantity !== undefined) {
      updatedata.quantity = quantity;
    }
    if (productCategory) {
      updatedata.productCategory = productCategory;
    }
    if (imageLocalPath) {
      const productImage = await uploadOncloudinary(imageLocalPath);
      updatedata.image = productImage.url;

      const oldImage = Oldproduct.image;
      if (oldImage) {
        await deletefromcloudinary(oldImage);
      }
    }
    const product = await Product.findByIdAndUpdate(
      productId,
      {
        $set: updatedata,
      },
      { new: true }
    );

    return res
      .status(200)
      .json(new ApiResponse(200, "Product updated successfully", product));
  } else {
    throw new ApiError(403, "Only owner can update product");
  }
});

const deleteProduct = AsyncHandler(async (req, res) => {
  const { productId } = req.params;
  if (!isValidObjectId(productId)) {
    throw new ApiError(401, "Invalid product Id");
  }
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  if (product.owner.equals(req.user._id)) {
    const oldProductImage = product.image;
    if (oldProductImage) {
      await deletefromcloudinary(oldProductImage);
    }
    const deletedProduct = await Product.findByIdAndDelete(productId);
    if (!deletedProduct) {
      throw new ApiError(500, "Something went wrong while deleting product");
    }
    return res
      .status(200)
      .json(
        new ApiResponse(200, "Successfully deleted the product", deletedProduct)
      );
  } else {
    throw new ApiError(401, "Only Owner can delete the product");
  }
});

const TogglePublishStatus = AsyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!isValidObjectId(productId)) {
    throw new ApiError(401, "Invalid Product Id");
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product not exist");
  }
  if (!product.owner.equals(req.user._id)) {
    throw new ApiError(403, "Only owner can toggle the status");
  }
  product.isPublished = !product.isPublished;
  await product.save();
  return res
    .status(200)
    .json(new ApiResponse(200, "Status successfully changed", product));
});
export {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  TogglePublishStatus,
};
