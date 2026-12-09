
import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },

    // Sifariş zamanı məhsulun məlumatlarının surəti
    productName: {
      type: String,
      required: true
    },

    productImage: {
      type: String,
      default: ''
    },

    basePrice: {
      type: Number,
      required: true
    },

    // Bir ədəd məhsulun yekun qiyməti
    price: {
      type: Number,
      required: true
    },

    quantity: {
      type: Number,
      default: 1
    },

    // Hər vahid üçün qiymətlər
    prices: {
      type: [Number],
      default: []
    },

    // RAM, SSD, GPU və s.
    selectedOptions: {
      type: Map,
      of: String,
      default: {}
    },

    isConfigured: {
      type: Boolean,
      default: false
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    items: [itemSchema],

    shippingAddress: {
      type: String
    },

    totalAmount: {
      type: Number
    },

    status: {
      type: String,
      enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    },

    stripeSessionId: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
