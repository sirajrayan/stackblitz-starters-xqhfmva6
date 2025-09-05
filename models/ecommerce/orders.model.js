import mongoose from 'mongoose';

const orderItemsSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderPrice: {
      type: Number,
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    orderItems: {
      //type:{
      //   productId: {
      //     type: mongoose.Schema.Types.ObjectId,
      //     ref: 'Product',
      //   },
      //   quantity: {
      //     type: Number,
      //     required: true,
      //   },
      // }
      type: [orderItemsSchema], //but this is good aproach
    },
    address: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'CANCELED', 'DILEVERED'],
      default: 'PENDING',
    },
  },
  { timeseries: true }
);

export const Order = mongoose.model('Order', orderSchema);
