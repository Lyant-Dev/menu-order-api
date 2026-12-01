const http = require("node:http");

// Menu data
const menu = [
  {
    id: 1,
    name: "Karamiso Ramen",
    price: 13.99,
  },
  {
    id: 2,
    name: "Double Cheese Burger",
    price: 13.99,
  },
  {
    id: 3,
    name: "Veggie Delight",
    price: 12.99,
  },
];

// Create a local server to receive requests
const server = http.createServer((req, res) => {
  if (req.url === "/menu" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Endpoint not found" }));
  }
});

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
