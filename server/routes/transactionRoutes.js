const express = require("express");
const {
    AddTransactions,
    getTransactions,
    updateTransaction,
    deleteTransaction
} = require("../controller/transactionController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/transaction", authMiddleware ,AddTransactions);
router.get("/transaction", authMiddleware ,getTransactions);
router.put("/transaction/:id", authMiddleware,updateTransaction);
router.delete("/transaction/:id", authMiddleware ,deleteTransaction)

module.exports = router;