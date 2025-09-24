const express = require("express");
const router = express.Router();


const { 
  getAllProducts, 
  getSingleProduct, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require("../Controllers/productsController");

router.get("/products", getAllProducts);
router.get("/products/:id", getSingleProduct);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

const { getAllProducts, getSingleProduct } = require("../Controllers/productsController");

router.get("/products", getAllProducts);

router.get("/products/:id", getSingleProduct);


module.exports = router;
