// config inicial
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

// forma de ler JSON / middlewares
app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(express.json());

// rota inicial / endpoint
app.get("/", (req, res) => {
  res.json({ message: "Hello World!" });
});

// rotas da API
const personRoutes = require("./routes/personRoutes");
app.use("/person", personRoutes);

// conexão com o MongoDB
mongoose
  .connect(
    `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@mongodb.orymvxs.mongodb.net/?retryWrites=true&w=majority&appName=MongoDB`
  )
  .then(() => {
    app.listen(3000, () => {
      console.log("Conectado ao MongoDB");
    });
  })
  .catch((err) => console.log(err));
