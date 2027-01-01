import express from "express";

const app = express();
const port = 3000;
app.use(express.json());

const menu = [
  {
    id: 1,
    nama: "Nasi Goreng Kampung",
    harga: 40000,
  },
  {
    id: 2,
    nama: "Mie Ayam",
    harga: 42000,
  },
  {
    id: 3,
    nama: "Tumis Udang",
    harga: 32000,
  },
];

// GET /menu
app.get("/menu", (req, res) => {
  res.status(200).json(menu);
});

// GET /menu/:id
app.get("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const menuId = menu.find((item) => item.id === id);

  if (!menuId) {
    return res.status(404).json({
      message: "Menu tidak ditemukan",
    });
  }
  res.status(200).json(menuId);
});

// POST /menu
app.post("/menu/", (req, res) => {
  const { nama, harga } = req.body;

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      message: "Request body tidak valid",
    });
  }
  if (
    typeof nama !== "string" ||
    nama.trim() === "" ||
    typeof harga !== "number" ||
    !Number.isFinite(harga) ||
    harga <= 0
  ) {
    return res.status(400).json({
      message: "Data menu tidak valid",
    });
  }

  const newId = Math.max(...menu.map((item) => item.id)) + 1;
  const newMenu = {
    id: newId,
    nama: nama.trim(),
    harga,
  };
  menu.push(newMenu);

  return res.status(201).json({
    message: "Menu baru ditambahkan!",
    data: newMenu,
  });
});

// DELETE /menu/:id
app.delete("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = menu.findIndex((item) => item.id === id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({
      message: "ID menu tidak valid",
    });
  }

  if (index === -1) {
    return res.status(404).json({
      message: "Menu tidak ditemukan",
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
