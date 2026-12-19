const express = require("express");
const mongoose = require("mongoose");
const Expense = require("../models/Expense");

const router = express.Router();

// GET all expenses (with optional category filter & search)
router.get("/", async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };

    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    next(err);
  }
});

// POST create a new expense
router.post("/", async (req, res, next) => {
  try {
    const { title, amount, category, date } = req.body;
    if (!title || !title.trim() || !amount || Number(amount) <= 0) {
      return res.status(400).json({ message: "Valid title and positive amount are required." });
    }
    const expense = await Expense.create({
      title: title.trim(),
      amount: Number(amount),
      category: category || "Other",
      date: date || Date.now(),
    });
    res.status(201).json(expense);
  } catch (err) {
    next(err);
  }
});

// DELETE an expense
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid expense ID." });
    }
    const deleted = await Expense.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Expense not found." });
    }
    res.status(200).json({ message: "Expense deleted successfully." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;