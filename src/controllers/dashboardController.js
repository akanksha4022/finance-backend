const Record = require("../models/Record");

exports.getSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const result = await Record.aggregate([
      {
        $match: { createdBy: userId }
      },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    let income = 0;
    let expense = 0;

    result.forEach((item) => {
      if (item._id === "income") income = item.total;
      if (item._id === "expense") expense = item.total;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCategorySummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const result = await Record.aggregate([
      {
        $match: { createdBy: userId }
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.json(result);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMonthlyTrends = async (req, res) => {
  try {
    const userId = req.user._id;

    const result = await Record.aggregate([
      {
        $match: { createdBy: userId }
      },
      {
        $group: {
          _id: {
            month: { $month: "$date" },
            year: { $year: "$date" }
          },
          total: { $sum: "$amount" }
        }
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 }
      }
    ]);

    res.json(result);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};