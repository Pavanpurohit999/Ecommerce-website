import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { Cart } from "../models/cart.model.js";
import { Order } from "../models/order.model.js";
import AsyncHandler from "../utils/AsyncHandler.js";
import Product from "../models/product.model.js";

const CreateOrder = AsyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) {
    throw new ApiError(404, "Cart does not exist");
  }
  if (cart.items.length === 0) {
    throw new ApiError(401, "Cart is empty");
  }

  for (let item of cart.items) {
    const product = await Product.findById(item.productId);
    if (!product) {
      throw new ApiError(404, "product does not exist");
    }

    if (product.quantity < item.quantity) {
      throw new ApiError(
        400,
        `${product.title} has only ${product.quantity} items left`
      );
    }
  }

  const orderItems = cart.items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    priceAtPurchase: item.price,
  }));

  const order = await Order.create({
    userId: req.user._id,
    items: orderItems,
    totalPrice: cart.totalPrice,
  });

  for (let item of cart.items) {
    const product = await Product.findById(item.productId);
    product.quantity -= item.quantity;
    await product.save();
  }

  cart.items = [];
  cart.totalItems = 0;
  cart.totalPrice = 0;
  await cart.save();

  return res
    .status(200)
    .json(new ApiResponse(201, "Order placed Successfully", order));
});

const CancelOrder = AsyncHandler(async (req, res) => {
  const { orderId } = req.params;

  const order = await Order.findOne({ _id: orderId, userId: req.user._id });
  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  for (let item of order.items) {
    const product = await Product.findById(item.productId);
    if (product) {
      product.quantity += item.quantity;
      await product.save();
    }
  }

  await Order.findByIdAndDelete(orderId);

  return res
    .status(200)
    .json(new ApiResponse(200, "Order Cancelled Successfully"));
});

const getUserOrder = AsyncHandler(async (req, res) => {
  const orders = await Order.find({ userId: req.user._id })
    .populate("items.productId")
    .sort({ createdAt: -1 });

  if (orders.length === 0) {
    throw new ApiError(404, "Empty order List");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, "Successfully fetched list of orders", orders));
});

const getSingleOrder = AsyncHandler(async (req, res) => {
  const { orderId } = req.params;

  const Userorder = await Order.findOne({
    _id: orderId,
    userId: req.user._id,
  }).populate("items.productId");

  if (!Userorder) {
    throw new ApiError(404, "Order not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, "Order fetched successfully", Userorder));
});

export { CreateOrder, CancelOrder, getUserOrder, getSingleOrder };
