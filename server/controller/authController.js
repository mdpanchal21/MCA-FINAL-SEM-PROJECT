const User = require("../model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fileds are required" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User Already exists" });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email, password: hashedpassword });

        return res.status(201).json({
            message: "User Register Succesfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    }
    catch (err) {
        console.error("Registration error",
            {
                message: err.message,
                stack: err.stack
            }
        )
        return res.status(500).json({ message: "Internal Server Error", err });
    }
};


exports.loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        };

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            {
                userId: user._id,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        return res.status(200).json({
            message: "Login succesfully",
            name: user.name,
            email: user.email,
            token: token
        })
    }
    catch (err) {
        return res.status(500).json({ message: "Internal server error" })
    }
};