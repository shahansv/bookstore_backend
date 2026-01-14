const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  //token is passed from client to server via request headers in authorization hey in request headers

  // we need to remove the bearer keyword and sepeate token from it
  // since it is a string we converted it into an array using split method
  // and we will get the token from 1st index
  let token = req.headers.authorization.split(" ")[1];

  try {
    if (token) {
      let decodedData = jwt.verify(token, process.env.jwtSecretkey);
      if (decodedData) {
        //next and update
        req.user = decodedData.email;
        next();
      } else {
        res.status(401).json({ message: "Invalied Token , Please login" });
      }
    } else {
      res.status(401).json({ message: "Token is requied , Please login" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message:
        "Somthing went wrong while validating token,please try login again",
    });
  }
};

module.exports = jwtMiddleware;
