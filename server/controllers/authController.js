const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" })

exports.register = async (req, res) => {
  try {
    const { name, email, password, dob, gender } = req.body

    if (!name || !email || !password)
      return res.status(400).json({ message: "Name, email and password are required" })

    const existing = await User.findOne({ email })
    if (existing)
      return res.status(400).json({ message: "An account with this email already exists" })

    const hashed = await bcrypt.hash(password, 12)
    const user = await User.create({ name, email, password: hashed, dob, gender })

    const token = signToken(user._id)

    res.status(201).json({
      token,
      user: { _id: user._id, name: user.name, email: user.email }
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required" })

    const user = await User.findOne({ email }).select("+password")
    if (!user)
      return res.status(401).json({ message: "Invalid credentials" })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" })

    const token = signToken(user._id)

    res.json({
      token,
      user: { _id: user._id, name: user.name, email: user.email }
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user) return res.status(404).json({ message: "User not found" })
    res.json({ _id: user._id, name: user.name, email: user.email })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}
