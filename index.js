import express from "express";

const app = express();
const port = 3000;

const menu = [
  {
    id: 1,
    nama: "Nasi Goreng Kampung",
    harga: "Rp40000",
  },
  {
    id: 2,
    nama: "Mie Ayam",
    harga: "Rp42000",
  },
  {
    id: 3,
    nama: "Tumis Udang",
    harga: "Rp32000",
  },
];

app.get("/menu", (req, res) => {
  res.status(200).json(menu);
});

app.get("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const menuId = menu.find((item) => item.id === id);

  if (!menuId) {
    return res.status(400).json({
      message: "Menu tidak ditemukan",
    });
  }
  res.status(200).json(menuId);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
