import { Cart } from "../models/cart.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import AsyncHandler from "../utils/AsyncHandler.js";
import { isValidObjectId } from "mongoose";
import Product from "../models/product.model.js";

/* --- Utility: Normalize cart for frontend --- */
const normalizeCart = (cart) => {
  return {
    items: cart.items.map((i) => ({
      _id: i.productId._id,
      title: i.productId.title,
      price: i.price,
      image: i.productId.image,
      productCategory: i.productId.productCategory,
      cartQuantity: i.quantity,
    })),
    totalItems: cart.totalItems,
    totalPrice: cart.totalPrice,
  };
};

const getCart = AsyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id }).populate(
    "items.productId"
  );
  if (!cart) {
    throw new ApiError(404, "Cart doesn't exist");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, "Cart fetched successfully", normalizeCart(cart))
    );
});

const AddtoCart = AsyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!isValidObjectId(productId)) {
    throw new ApiError(401, "Invalid ProductId");
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, "Product does not exist");
  }

  const price = product.price;

  let cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      userId: req.user._id,
      items: [
        {
          productId,
          quantity,
          price,
        },
      ],
      totalItems: 1,
      totalPrice: price * quantity,
    });

    const populatedCart = await Cart.findById(cart._id).populate(
      "items.productId"
    );

    return res
      .status(201)
      .json(
        new ApiResponse(201, "Item added to Cart", normalizeCart(populatedCart))
      );
  }

  const ItemsIndex = cart.items.findIndex((item) =>
    item.productId.equals(productId)
  );

  if (ItemsIndex > -1) {
    cart.items[ItemsIndex].quantity += quantity;
  } else {
    cart.items.push({
      productId,
      quantity,
      price,
    });
  }

  cart.totalItems = cart.items.length;
  cart.totalPrice = cart.items.reduce(
    (sum, items) => sum + items.quantity * items.price,
    0
  );

  await cart.save();

  const populatedCart = await Cart.findById(cart._id).populate(
    "items.productId"
  );

  return res
    .status(200)
    .json(
      new ApiResponse(200, "Items added to Cart", normalizeCart(populatedCart))
    );
});

const RemoveFromCart = AsyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!isValidObjectId(productId)) {
    throw new ApiError(401, "Invalid productId");
  }

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) {
    throw new ApiError(404, "Cart does not exist");
  }

  const ItemsIndex = cart.items.findIndex((item) =>
    item.productId.equals(productId)
  );

  if (ItemsIndex === -1) {
    throw new ApiError(404, "Product does not exist");
  }

  cart.items.splice(ItemsIndex, 1);
  cart.totalItems = cart.items.length;
  cart.totalPrice = cart.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  if (cart.items.length === 0) {
    cart.totalItems = 0;
    cart.totalPrice = 0;
  }

  await cart.save();

  const populatedCart = await Cart.findById(cart._id).populate(
    "items.productId"
  );
  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Item removed from Cart",
        normalizeCart(populatedCart)
      )
    );
});

const Togglequantity = AsyncHandler(async (req, res) => {
  const { productId, action } = req.params;
  if (!isValidObjectId(productId)) {
    throw new ApiError(401, "Invalid productId");
  }

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) {
    throw new ApiError(404, "Cart doesn't exist");
  }

  const ItemsIndex = cart.items.findIndex((item) =>
    item.productId.equals(productId)
  );

  if (ItemsIndex === -1) {
    throw new ApiError(404, "Product doesn't exist");
  }
  let item = cart.items[ItemsIndex];
  if (action === "increment") {
    item.quantity += 1;
  }
  if (action === "decrement") {
    item.quantity -= 1;
  }
  if (item.quantity <= 0) {
    cart.items.splice(ItemsIndex, 1);
  }

  cart.totalItems = cart.items.length;
  cart.totalPrice = cart.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  await cart.save();

  const populatedCart = await Cart.findById(cart._id).populate(
    "items.productId"
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Quantity toggled successfully",
        normalizeCart(populatedCart)
      )
    );
});

const clearCart = AsyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) {
    throw new ApiError(404, "Cart does not exist");
  }
  cart.items = [];
  cart.totalItems = 0;
  cart.totalPrice = 0;

  await cart.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, "Cart cleared Successfully", normalizeCart(cart))
    );
});

export { getCart, AddtoCart, RemoveFromCart, Togglequantity, clearCart };
