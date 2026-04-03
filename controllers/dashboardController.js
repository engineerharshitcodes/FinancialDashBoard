const FinancialRecord = require("../models/financialModel");

const getSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let matchStage = { userId: req.user.userId };

    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    const data = await FinancialRecord.aggregate([
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    data.forEach(item => {
      if (item._id === "INCOME") totalIncome = item.total;
      if (item._id === "EXPENSE") totalExpense = item.total;
    });

    res.status(200).json({
      summary: {
        totalIncome,
        totalExpense,
        netBalance: totalIncome - totalExpense
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

const categoryBreakdown = async (req, res) => {
  try {
    const data = await FinancialRecord.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      },
      { $sort: { total: -1 } }
    ]);
    
   if (data.length === 0) {
      return res.status(200).json({
        message: "No data available",
        data: []
      });
    }
    res.json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const monthlyTrends = async (req, res) => {
  try {
    const data = await FinancialRecord.aggregate([
      {
        $group: {
          _id: { month: { $month: "$date" } },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.month": 1 } }
    ]);

     if (data.length === 0) {
      return res.status(200).json({
        message: "No data available",
        data: []
      });
    }
    res.json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const recentActivity = async (req, res) => {
  try {
    const records = await FinancialRecord.find()
      .sort({ createdAt: -1 })
      .limit(5);
   if (records.length === 0) {
      return res.status(404).json({ message: "No records found" });
    }

    res.json(records);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
    getSummary,
    categoryBreakdown,
    monthlyTrends,
    recentActivity
};