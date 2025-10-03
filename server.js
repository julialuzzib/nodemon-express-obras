const express = require("express");
const app = express();
const obrasRoutes = require("./src/obras");

app.use(express.json());

app.get("/", (req, res) => {
    res.send("<h1>Obras de Arte 🎨</h1><p>Use /obras para acessar os endpoints.</p>");
});

app.use("/obras", obrasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
