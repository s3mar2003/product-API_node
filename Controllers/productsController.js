// مؤقتًا مصفوفة لتخزين المنتجات
let products = [
  { id: 1, name: "Product A", price: 100 },
  { id: 2, name: "Product B", price: 200 },
  { id: 3, name: "Product C", price: 300 },
];

const getAllProducts = (req, res) => {
  res.json(products);
};

const getSingleProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
};

module.exports = {
  getAllProducts,
  getSingleProduct
};
