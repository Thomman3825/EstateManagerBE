// src/services/workerService.js
const Worker = require('../models/Worker');
const Expense = require('../models/Expense');

const { getWeekNumber, getMonthName } = require('../utils/helper');

exports.processWorkerPayment = async ({ workerId, daysWorked, deductionAmount, date }) => {
    const payDate = new Date(date);
    
    // 1. Find Worker (and populate estate to ensure we have the ID)
    const worker = await Worker.findById(workerId);
    if (!worker) throw new Error('Worker not found');

    // 2. Calculate Financials
    const grossWage = worker.dailyWage * daysWorked;
    const netPayable = grossWage - deductionAmount;

    if (netPayable < 0) throw new Error('Deduction cannot exceed wage.');

    // 3. Update Worker (Loan Logic)
    if (deductionAmount > 0) {
        worker.currentBalance -= deductionAmount;
        worker.loanHistory.push({
            type: 'WAGE_DEDUCTION',
            amount: deductionAmount,
            date: payDate,
            notes: `Deducted from ${daysWorked} days wage`
        });
        await worker.save();
    }

    // 4. Create Expense LINKED TO THE ESTATE
    const newExpense = new Expense({
        estate: worker.estate, // <--- AUTOMATICALLY LINK TO WORKER'S ESTATE
        date: payDate,
        category: 'Wages',
        amount: netPayable,
        description: `Wages: ${worker.name}`,
        weekNumber: getWeekNumber(payDate),
        month: getMonthName(payDate),
        type: 'WAGE',
        workerId: worker._id,
        daysWorked,
        deductionAmount
    });

    await newExpense.save();

    return { success: true, paidAmount: netPayable };
};

// Update: Get workers for a SPECIFIC Estate
exports.getWorkersByEstate = async (estateId) => {
    return await Worker.find({ estate: estateId });
};

// Update: Create worker in a SPECIFIC Estate
exports.createWorker = async (data) => {
    const workerData = {
            ...data,
            wageHistory: [{ 
                wage: data.dailyWage || 0, 
                date: new Date() 
            }]
        };
    return await Worker.create(workerData);
};

exports.updateWorker = async (id, data) => {
        const worker = await Worker.findById(id);
        if (!worker) throw new Error('Worker not found');

        // Logic: If wage is changing, add to history
        if (data.dailyWage !== undefined && Number(data.dailyWage) !== worker.dailyWage) {
            worker.wageHistory.push({
                wage: Number(data.dailyWage),
                date: new Date()
            });
        }

        // Update fields
        Object.assign(worker, data);
        return await worker.save();
    };