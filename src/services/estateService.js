const Estate = require('../models/Estates');
const mongoose = require('mongoose');

exports.createEstate = async (data, userId) => {
    // Link estate to the logged-in user
    const estate = new Estate({ ...data, owner: userId });
    return await estate.save();
};

exports.getEstatesWithStats = async (userId) => {
    const ownerId = new mongoose.Types.ObjectId(userId);

    // Complex Aggregation Pipeline to get Summary Stats per Estate
    return await Estate.aggregate([
        // 1. Filter by Owner
        { $match: { owner: ownerId } },

        // 2. Lookup Workers (Count them)
        {
            $lookup: {
                from: 'workers',
                localField: '_id',
                foreignField: 'estate',
                as: 'workerData'
            }
        },

        // 3. Lookup Expenses (Sum them)
        {
            $lookup: {
                from: 'expenses',
                localField: '_id',
                foreignField: 'estate',
                as: 'expenseData'
            }
        },

        // 4. Lookup Sales (Sum them)
        {
            $lookup: {
                from: 'sales',
                localField: '_id',
                foreignField: 'estate',
                as: 'salesData'
            }
        },

        // 5. Final Projection
        {
            $project: {
                name: 1,
                location: 1,
                createdAt: 1,
                workerCount: { $size: "$workerData" },
                totalExpenses: { $sum: "$expenseData.amount" },
                totalSales: { $sum: "$salesData.grandTotal" }
            }
        }
    ]);
};

exports.getEstateById = async (id, userId) => {
    // Ensure user owns the estate they are trying to view
    const estate = await Estate.findOne({ _id: id, owner: userId });
    if (!estate) throw new Error('Estate not found or unauthorized');
    return estate;
};