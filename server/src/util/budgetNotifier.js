import budgets from "../models/budget.model.js";
import transactions from "../models/transaction.model.js";
import admin from "../models/admin.model.js";
import { sendBudgetUsageEmail } from "./mailer.js";

const THRESHOLDS = [50, 75, 90, 100];

const getPeriodStart = (period) => {
  const now = new Date();

  if (period === "yearly") {
    return new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
  }

  return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
};

const calculateUsedPercent = (usedAmount, budgetAmount) => {
  if (!budgetAmount || budgetAmount <= 0) {
    return 0;
  }

  return (usedAmount / budgetAmount) * 100;
};

const getReachedThresholds = (percent) => THRESHOLDS.filter((value) => percent >= value);

const getHighestNewThreshold = (reachedThresholds, alreadyAlerted) => {
  const newThresholds = reachedThresholds.filter((value) => !alreadyAlerted.includes(value));
  if (newThresholds.length === 0) {
    return null;
  }
  return Math.max(...newThresholds);
};

export const evaluateAndSendBudgetAlerts = async ({ userId, category }) => {
  if (!userId || !category) {
    return;
  }

  try {
    const budgetList = await budgets.find({ userId, category });

    if (!budgetList.length) {
      return;
    }

    const user = await admin.findById(userId);

    if (!user?.email) {
      return;
    }

    for (const budget of budgetList) {
      const periodStart = getPeriodStart(budget.period);

      const aggregateResult = await transactions.aggregate([
        {
          $match: {
            userId: budget.userId,
            category: budget.category,
            type: "expense",
            createdAt: { $gte: periodStart },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" },
          },
        },
      ]);

      const usedAmount = Number(aggregateResult?.[0]?.total || 0);
      const budgetAmount = Number(budget.amount || 0);
      const usedPercent = calculateUsedPercent(usedAmount, budgetAmount);

      const reachedThresholds = getReachedThresholds(usedPercent);
      const alreadyAlerted = Array.isArray(budget.alertedThresholds) ? budget.alertedThresholds : [];
      const highestNewThreshold = getHighestNewThreshold(reachedThresholds, alreadyAlerted);

      if (highestNewThreshold !== null && user.emailNotificationsEnabled !== false) {
        await sendBudgetUsageEmail({
          to: user.email,
          name: user.name,
          category: budget.category,
          threshold: highestNewThreshold,
          usedAmount,
          budgetAmount,
          period: budget.period,
        });
      }

      budget.alertedThresholds = reachedThresholds;
      await budget.save();
    }
  } catch (error) {
    console.error("Budget alert evaluation failed:", error.message);
  }
};
