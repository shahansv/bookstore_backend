const express = require("express");
const authController = require("./controllers/authController");
const jwtMiddleware = require("./middlewares/jwtMiddleware");
const {
  AddBookController,
  getAllBooksController,
  getSampleBookDataController,
  getSingleBook,
} = require("./controllers/bookController");
const multerConfig = require("./middlewares/multerMiddleware");
const userController = require("./controllers/userController");
const jobController = require("./controllers/jobController");
const applicationController = require("./controllers/applicationController");
const jwtAdminMiddleware = require("./middlewares/jwtAdminMiddleware");
const resumeMulterConfig = require("./middlewares/resumeMulterMiddleware");
const purchaseController = require("./controllers/purchaseController");

const routes = new express.Router();


routes.post("/registerUser", authController.registerUser);
routes.post("/loginUser", authController.loginUser);
routes.post("/googleLogin", authController.googleLoginApi);
routes.post("/addBook", jwtMiddleware, multerConfig.array("uploadedImages"), AddBookController);
routes.get("/getAllBookData", jwtMiddleware, getAllBooksController);
routes.get("/getSampleBookData", getSampleBookDataController);
routes.get("/getSingleBookData/:id", jwtMiddleware, getSingleBook);
routes.get("/userDetails", jwtMiddleware, userController.getUserDetails);
routes.patch("/:id/updateProfile", jwtMiddleware, multerConfig.single("profilePhoto"), userController.updateProfile);
routes.get("/getAllUsers", jwtAdminMiddleware, userController.getAllUsers);
routes.post("/addJob", jwtAdminMiddleware, jobController.addJob);
routes.get("/getAllJobs", jobController.getJobs);
routes.delete("/:id/deleteJob", jwtAdminMiddleware, jobController.deleteJob);
routes.post("/applyJob", resumeMulterConfig.single("resume"), applicationController.applyJob);
routes.get("/getAllApplications", jwtAdminMiddleware, applicationController.getAllApplications);
routes.post("/purchaseBook",jwtMiddleware,purchaseController.purchaseBook);

module.exports = routes;
