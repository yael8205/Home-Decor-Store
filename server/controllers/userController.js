const User = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const register = async (req, res) => {
   const { userName, password, name, email, phone } = req.body
   if (!userName || !password || !name || !email) {
      return res.status(400).json("missing required fields")
   }
   const duplicateUser = await User.findOne({ userName: userName }).lean()
   if (duplicateUser) {
      return res.status(409).json("There is already exist userName with this name ")
   }
   const hashPassword = await bcrypt.hash(password, 10)
   const newUser = await User.create({ userName, password: hashPassword, name, email, phone })
   if (!newUser) {
      return res.status(500).json("Unable to create a new user")
   }
   res.json(`user ${newUser.name} created`)

}

const login = async (req, res) => {
   const { userName, password } = req.body
   if (!userName || !password) {
      return res.status(400).json("missing required fields")
   }
   const searchUser = await User.findOne({ userName: userName })
   if (!searchUser || searchUser.active === false) {
      return res.status(401).json("Unauthorized")
   }
   const match = await bcrypt.compare(password, searchUser.password)
   if (!match) {
      return res.status(401).json("Unauthorized")
   }
   const userInformation = {
      _id: searchUser._id,
      name: searchUser.name,
      userName: searchUser.userName,
      role: searchUser.role,
      email: searchUser.email
   }
   const accessToken = jwt.sign(userInformation, process.env.ACCESS_TOKEN_SECRET)
   console.log("accessToken", accessToken);
   res.json({ token: accessToken });

}

module.exports = { register, login }
