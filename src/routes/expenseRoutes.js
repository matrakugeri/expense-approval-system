import { Router } from "express";
import {
    createExpense,
    getMyExpenses,
    getPendingExpenses,
    reviewExpense
} from "../controllers/expenseController.js";
import {
    protect,
} from "../middlewares/protect.js";
import { restrictTo } from "../middlewares/restrictTo.js";

const router = Router();

router.post(
    "/",
    protect,
    restrictTo("employee"),
    createExpense
);

router.get(
    "/my-expenses",
    protect,
    restrictTo("employee"),
    getMyExpenses
);

router.get(
    "/pending",
    protect,
    restrictTo("manager"),
    getPendingExpenses
);

router.patch(
    "/:id",
    protect,
    restrictTo("manager"),
    reviewExpense
);


export default router;