const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let password = req.body.password;
    let email = req.body.email;

    if (userName && password && email) {
      let existingUser = await userModel.findOne({ email: email });
      if (existingUser) {
        res
          .status(409)
          .json({ message: "User with this email id already registered" });
      } else {
        let newUser = new userModel({ userName, email, password });
        await newUser.save();
        res
          .status(201)
          .json({ message: "User successfully registered", newUser });
      }
    } else {
      res.status(400).json({ message: "Please fill the fields" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Somthing went wrong in server" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let password = req.body.password;
    let email = req.body.email;
    console.log(password, email);
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      if (existingUser.password == password) {
        let payLoad = {
          userName: existingUser.userName,
          email: existingUser.email,
          userType: existingUser.userType,
        };

        let token = jwt.sign(payLoad, process.env.jwtSecretkey);

        res
          .status(200)
          .json({ message: "Login Successfull", token, existingUser });
      } else {
        res.status(400).json({ message: "Invalied Password" });
      }
    } else {
      res.status(400).json({ message: "User with this email not exists" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Somthing went wrong in server" });
  }
};

exports.googleLoginApi = async (req, res) => {
  try {
    let { email, userName, profilePhoto } = req.body;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      //Login Logic
      let payLoad = {
        userName: existingUser.userName,
        email: existingUser.email,
        userType: existingUser.userType,
      };

      let token = jwt.sign(payLoad, process.env.jwtSecretkey);

      res
        .status(200)
        .json({ message: "Login Successfully", token, existingUser });
    } else {
      //Register Logic
      let newUser = new userModel({
        userName,
        email,
        password: "googlePassword",
        profilePhoto,
      });
      await newUser.save();
      let payLoad = {
        userName: newUser.userName,
        email: newUser.email,
        userType: newUser.userType,
      };
      let token = jwt.sign(payLoad, process.env.jwtSecretkey);

      res.status(201).json({ message: "Login Successfully", token });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Somthing went wrong in server" });
  }
};
