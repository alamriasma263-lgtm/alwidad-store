import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(

  {

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true
    },

    items: {
      type: Array,
      required: true
    },

    totalAmount: {
      type: Number,
      required: true
    },

    delivered: {
      type: Boolean,
      default: false
    },
    location: {
  latitude: Number,
  longitude: Number
}

  },

  {
    timestamps: true
  }

);

const OrderModel = mongoose.model(
  "orders",
  orderSchema
);


export default OrderModel;