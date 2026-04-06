const Record = require("../models/Record");

// ➕ Create Record
exports.createRecord = async (req, res) => {
	try {
		const record = await Record.create({
			...req.body,
			createdBy: req.user._id,
		});

		if (!req.body.amount || req.body.amount <= 0) {
			return res.status(400).json({ message: "Invalid amount" });
		}

		res.status(201).json(record);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate, page = 1, limit = 5 } = req.query;

    let filter = { createdBy: req.user._id };

    // 🔍 Filters
    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    // 📄 Pagination logic
    const skip = (page - 1) * limit;

    const records = await Record.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit));

    // 📊 Total count (important for frontend)
    const total = await Record.countDocuments(filter);

    res.json({
      success: true,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      totalRecords: total,
      count: records.length,
      data: records,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRecord = async (req, res) => {
	try {
		const record = await Record.findById(req.params.id);

		if (!record) {
			return res.status(404).json({ message: "Record not found" });
		}

		// only owner or admin
		if (
			record.createdBy.toString() !== req.user._id.toString() &&
			req.user.role !== "admin"
		) {
			return res.status(403).json({ message: "Not allowed" });
		}

		const updated = await Record.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
		});

		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

exports.deleteRecord = async (req, res) => {
	try {
		const record = await Record.findById(req.params.id);

		if (!record) {
			return res.status(404).json({ message: "Record not found" });
		}

		if (
			record.createdBy.toString() !== req.user._id.toString() &&
			req.user.role !== "admin"
		) {
			return res.status(403).json({ message: "Not allowed" });
		}

		await record.deleteOne();

		res.json({ message: "Record deleted" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
