import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a product name"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Please provide a category"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Please provide the original price"],
    },
    discountPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    brandName: {
      type: String,
      required: [true, "Please provide a brand name"],
      trim: true,
    },
    imageUrl: {
      type: String,
      default: "../../frontend/public/images/8.png",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

ProductSchema.virtual("discountedPrice").get(function () {
  if (this.discountPercentage > 0) {
    return this.price * (1 - this.discountPercentage / 100);
  }
  return this.price;
});

export default mongoose.model("Product", ProductSchema);
