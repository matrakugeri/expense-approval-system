import Expense from "../models/Expense.js";

export const createExpense = async (
    req,
    res,
    next
) => {
    try {
        const {
            amount,
            description,
            category,
            date,
        } = req.body;

        if (!amount || !description || !date || !category) {
          return res.status(400).json({
                status: "fail",
                message: "Please fill all required fields"
            })
        }

        let status = "PENDING";

        if (amount > 50) {
            status = "REJECTED";
        }

        const expense = await Expense.create({
            amount,
            description,
            category,
            date,
            status,
            createdBy: req.user._id,
        });

        res.status(201).json({
            status: "success",
            data: {
                expense,
            },
        });


    } catch (err) {
        next(err);
    }

};

export const getMyExpenses = async (
    req,
    res,
    next
) => {

    try {

        const expenses = await Expense.find({
            createdBy: req.user._id,
        });

        res.status(200).json({
            status: "success",
            results: expenses.length,
            data: {
                expenses
            }
        });

    } catch (err) {
        next(err);
    }
};

export const getPendingExpenses = async (
    req,
    res,
    next
) => {

    try {

        const expenses = await Expense.find({
            status: "PENDING"
        }).populate(
            "createdBy",
            "name email"
        );


        res.status(200).json({
            status: "success",
            results: expenses.length,
            data: {
                expenses
            }
        });


    } catch (err) {
        next(err);
    }

};


export const reviewExpense = async (req, res, next) => {
    try {
        const { status, rejectionReason } = req.body;

        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({
                status: "fail",
                message: "Status must be either APPROVED or REJECTED.",
            });
        }

        if (status === "REJECTED" && !rejectionReason) {
            return res.status(400).json({
                status: "fail",
                message: "Rejection reason is required.",
            });
        }

        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                status: "fail",
                message: "Expense not found.",
            });
        }

        if (expense.status !== "PENDING") {
            return res.status(400).json({
                status: "fail",
                message: "This expense has already been reviewed.",
            });
        }

        expense.status = status;
        expense.reviewedBy = req.user._id;

        if (status === "REJECTED") {
            expense.rejectionReason = rejectionReason;
        }

        await expense.save();

        res.status(200).json({
            status: "success",
            data: {
                expense,
            },
        });
    } catch (err) {
        next(err);
    }
};

