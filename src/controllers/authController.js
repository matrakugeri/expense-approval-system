import User from "../models/User.js";
import { sendAuthResponse } from "../utils/auth-helpers.js";

export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        status: "fail",
        message: "Email already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    sendAuthResponse(user, 201, res);

  } catch (err) {
    next(err);
  }

};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide email and password",
      });
    }

    const user = await User.findOne({ email })
      .select("+password");

    if (
      !user ||
      !(await user.correctPassword(password, user.password))
    ) {

      return res.status(401).json({
        status: "fail",
        message: "Incorrect email or password",
      });

    }

    sendAuthResponse(user, 200, res);

  } catch (err) {
    next(err);
  }
};

export const logout = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({
    status: "success",
    message: "Logged out successfully",
  });

};

export const getMe = async (req, res) => {

  res.status(200).json({
    status: "success",
    data: {
      user: req.user,
    },
  });

};