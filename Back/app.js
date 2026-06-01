const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const usuarioRoutes = require("../Back/routes/usuario");
const produtoRoutes = require("../Back/routes/produto");
const descarteRoutes = require("./routes/descarte");

// registrar rota
app.use("/v1/doceria/usuario", usuarioRoutes);
app.use("/v1/doceria/produto", produtoRoutes);
app.use("/v1/doceria/descarte", descarteRoutes);

app.listen(8080, function () {
  console.log("API funcionando");
});
