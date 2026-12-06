const express = require("express");

const app = express();
const PORT = 3000;

//middleware
app.use(express.json());

const menu = [
  {
    id: 1,
    name: "Classic Burger",
    price: 40000,
  },
  {
    id: 2,
    name: "Double Cheese Burger",
    price: 56000,
  },
  {
    id: 3,
    name: "Veggie Delight",
    price: 28000,
  },
];
// GET /menu
app.get("/menu", (req, res) => {
  res.status(200).json(menu);
});

// POST /menu
app.post("/menu", (req, res) => {
  const { name, price } = req.body;
  // Validate input
  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const newMenu = {
    id: menu.length + 1,
    name: name,
    price: price,
  };
  menu.push(newMenu);
  res.status(201).json({
    message: "Menu item added successfully",
    data: newMenu,
  });
});

// DELETE /menu/:id
app.delete("/menu/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const menuExist = menu.some((item) => item.id === id);
  if (!menuExist) {
    return res.status(404).json({
      message: "Menu not found",
    });
  }
  const updatedMenu = menu.filter((item) => item.id !== id);

  menu.length = 0;
  menu.push(...updatedMenu);

  res.status(200).json({
    message: "Menu deleted",
  });
});

//Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
