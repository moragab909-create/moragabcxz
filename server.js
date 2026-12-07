
const http = require("node:http");

const PORT = Number(process.env.PORT || 3000);

// بيانات تجريبية فقط، وليست مبيعات حقيقية.
const products = [
  { id: "001", name: "Creator Launch Kit", price: 29, sales: 18 },
  { id: "002", name: "AI Workflow Guide", price: 19, sales: 11 },
  { id: "003", name: "Social Content Pack", price: 15, sales: 6 }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.url === "/api/health") {
    res.end(JSON.stringify({
      ok: true,
      version: "0.1.0",
      mode: "demo"
    }));
    return;
  }

  if (req.url === "/api/dashboard") {
    const sales = products.reduce((s, p) => s + p.sales, 0);
    const revenue = products.reduce(
      (s, p) => s + p.sales * p.price, 0
    );

    res.end(JSON.stringify({
      business: "MØRAGAB AI BUSINESS",
      market: "global",
      gumroadConnected: false,
      notice: "Demo data only",
      summary: {
        sales,
        grossRevenue: revenue,
        productCount: products.length
      },
      products
    }));
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("MORAGAB API running on port " + PORT);
});
