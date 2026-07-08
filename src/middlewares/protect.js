import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        let token;
        if (req.cookies.jwt) {
            token = req.cookies.jwt;
        }

        if (!token) {

            return res.status(401).json({
                status: "fail",
                message: "You are not logged in",
            });

        }
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const currentUser = await User.findById(decoded.id);

        if (!currentUser) {

            return res.status(401).json({
                status: "fail",
                message: "User no longer exists",
            });

        }

        req.user = currentUser;

        next();

    } catch (err) {
        next(err);
    }
};