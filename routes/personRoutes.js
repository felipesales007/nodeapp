const mongoose = require("mongoose");
const router = require("express").Router();
const Person = require("../models/Person");

// POST - criar pessoas
router.post("/", async (req, res) => {
  const { name, salary, approved } = req.body;

  if (!name || !salary || approved === undefined) {
    return res.status(422).json({ error: "Todos os campos são obrigatórios." });
  }

  const person = {
    name,
    salary,
    approved,
  };

  try {
    // criando dados
    await Person.create(person);
    res
      .status(201)
      .json({ message: "Pessoa inserida no sistema com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

// GET - listar pessoas
router.get("/", async (req, res) => {
  try {
    const people = await Person.find();
    res.status(200).json(people);
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

// GET:id - obter pessoa
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "ID inválido." });
  }

  try {
    const person = await Person.findById(id);
    // const person = await Person.findOne({ _id: id });
    if (!person) {
      return res.status(404).json({ error: "Pessoa não encontrada." });
    }
    res.status(200).json(person);
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

// PATCH - atualizar pessoa
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, salary, approved } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "ID inválido." });
  }

  try {
    const person = await Person.findById(id);
    if (!person) {
      return res.status(404).json({ error: "Pessoa não encontrada." });
    }

    // Atualizando os dados
    person.name = name;
    person.salary = salary;
    person.approved = approved;

    await person.save();
    res.status(200).json({ message: "Pessoa atualizada com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

// DELETE - remover pessoa
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "ID inválido." });
  }

  try {
    const person = await Person.findByIdAndDelete(id);
    if (!person) {
      return res.status(404).json({ error: "Pessoa não encontrada." });
    }

    res.status(200).json({ message: "Pessoa removida com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

module.exports = router;
