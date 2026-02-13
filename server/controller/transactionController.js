const Transaction = require("../model/Transaction");

exports.AddTransactions = async (req, res) => {
    try {
        const { userId } = req.user;
        const { type, amount, description, category } = req.body;

        if (!userId || !type || !amount || !category) {
            return res.status(400).json({ message: "Enter valid details" });
        };

        const newTransaction = new Transaction({
            userId,
            type,
            amount,
            description,
            category
        });

        const savedTransaction = await newTransaction.save();

        return res.status(201).json({
            message: "Transaction Added Succesfully",
            data: savedTransaction
        });
    }
    catch (err) {
        console.error("Transaction add error :",
            {
                message: err.message,
                stack: err.stack
            });
        return res.status(500).json({
            message: "Internal server error"
        });
    };
};

exports.getTransactions = async (req, res) => {
    try {
        const { userId } = req.user;

        if (!userId) {
            return res.status(400).json({ message: "UserId is required" });
        };

        const transactions = await Transaction.find({ userId }).sort({ createdAt: -1 });

        if (transactions.length === 0) {
            return res.status(404).json({ message: `Transactions not found for userId ${userId}` })
        }

        return res.status(201).json({
            message: "Transactions fetched succesfully",
            data: transactions
        });

    }
    catch (err) {
        console.error("Failed in fetching transactions ",
            {
                message: err.message,
                stack: err.stack
            }
        )
    }
    return res.status(500).json({ message: "Internal server error" });
};

exports.updateTransaction = async (req, res) => {
    try {
        const { id: transactionId } = req.params;
        const { type, amount, description, category } = req.body;

        if (!transactionId) {
            return res.status(400).json({
                message: "TransactionId is required"
            });
        };

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            transactionId,
            {
                type,
                category,
                description,
                amount
            },
            {
                new: true
            }
        );

        if (!updatedTransaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        };

        return res.status(201).json({
            message: "Transaction update successfully",
            data: updatedTransaction
        });
    }
    catch (err) {
        console.error("Update Transaction error",
            {
                message: err.message,
                stack: err.stack
            }
        );
        return res.status(500).json({ message: "Internal server error" });
    };
};

exports.deleteTransaction = async (req, res) => {
    try {
        const { id: transactionId } = req.params;

        if (!transactionId) {
            return res.status(400).json({
                message: "Transactionid is required"
            });
        };

        const deletedTransaction = await Transaction.findByIdAndDelete(
            transactionId
        );

        if (!deletedTransaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        };

        return res.status(201).json({
            message: "Transaction delete successfully",
            data: deletedTransaction
        });
    }
    catch (err) {
        console.error("Delete transaction error",
            {
                message: err.message,
                stack: err.stack
            }
        );
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};