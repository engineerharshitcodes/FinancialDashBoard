const FinancialRecord = require("../models/financialModel");


const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date } = req.body;

    const alreadyExist = await FinancialRecord.findOne({
      amount,
      type,
      category,
      date,
      userId: req.user.userId
    });

    if (alreadyExist) {
      return res.status(400).json({ message: "Record already exists" });
    }

    const record = await FinancialRecord.create({
      ...req.body,
      userId: req.user.userId
    });

    res.status(201).json(record);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getRecords = async (req, res) => {
  try {
    const {
      type,
      category,
      startDate,
      endDate,
      page = 1,
      limit = 5
    } = req.query;

    let filter = {};

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const skip = (page - 1) * limit;

    const records = await FinancialRecord.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await FinancialRecord.countDocuments(filter);

    res.json({
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      records
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const updateRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    if (
      record.userId.toString() !== req.user.userId &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedRecord = await FinancialRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true 
      }
    );

    res.status(200).json(updatedRecord);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.findByIdAndDelete(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.status(200).json({
      message: "Record deleted successfully",
      recordId: req.params.id
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
};