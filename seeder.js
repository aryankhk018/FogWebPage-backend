import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";

const productsData = [
  {
    name: "Syltherine",
    category: "Stylish cafe chair",
    price: 2500000,
    discountPercentage: 10,
    brandName: "Syltherine",
    description: "A stylish chair perfect for modern cafes and kitchens.",
    isNew: false,
  },
  {
    name: "Leviosa",
    category: "Stylish cafe chair",
    price: 2500000,
    brandName: "Leviosa",
    description:
      "Elegant and comfortable, the Leviosa chair adds a touch of class.",
    isNew: true,
  },
  {
    name: "Lolito",
    category: "Luxury big sofa",
    price: 7000000,
    discountPercentage: 25,
    brandName: "Lolito",
    description: "A luxurious and spacious sofa for the whole family.",
    isNew: false,
  },
  {
    name: "Respira",
    category: "Outdoor bar table and stool",
    price: 500000,
    brandName: "Respira",
    description: "Durable and weather-resistant outdoor furniture.",
    isNew: true,
  },
  {
    name: "Grifo",
    category: "Night lamp",
    price: 1500000,
    brandName: "Grifo",
    description: "A modern night lamp with adjustable brightness.",
    isNew: false,
  },
  {
    name: "Muggo",
    category: "Small mug",
    price: 150000,
    discountPercentage: 5,
    brandName: "Muggo",
    description: "A charming and sturdy mug for your morning coffee.",
    isNew: false,
  },
  {
    name: "Pingky",
    category: "Cute bed set",
    price: 7000000,
    brandName: "Pingky",
    description: "A soft and adorable bed set, perfect for a cozy bedroom.",
    isNew: true,
  },
  {
    name: "Potty",
    category: "Minimalist flower pot",
    price: 500000,
    brandName: "Potty",
    description: "A sleek and minimalist pot to showcase your favorite plants.",
    isNew: false,
  },
  {
    name: "Uranus",
    category: "Modern ceiling light",
    price: 3500000,
    brandName: "Uranus",
    description: "Brighten up your space with this stunning ceiling light.",
    isNew: true,
  },
  {
    name: "Terra",
    category: "Vintage bookshelf",
    price: 4200000,
    discountPercentage: 15,
    brandName: "Terra",
    description: "A classic bookshelf with ample storage for your collection.",
    isNew: false,
  },
];

// Add the correct imageUrl to each product
const products = productsData.map((product, index) => ({
  ...product,
  imageUrl: `/images/${index + 1}.png`,
}));

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);
    console.log("MongoDB connected for seeding...");

    await Product.deleteMany();
    console.log("Existing products deleted.");

    await Product.insertMany(products);
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedDB();
