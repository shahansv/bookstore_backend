const applicationModel = require("../models/applicationModel");

exports.applyJob = async (req, res) => {
  try {
    let { fullName, phoneNumber, email, jobId, jobRole } = req.body;
    let resume = req.file.filename;

    let existingApplication = await applicationModel.findOne({ email, jobId });
    if (existingApplication) {
      res.status(409).json({ message: "Already applied to this job role" });
    } else {
      let newApplication = new applicationModel({
        fullName,
        phoneNumber,
        email,
        jobId,
        jobRole,
        resume,
      });

      await newApplication.save();

      res.status(201).json({ message: "Sucessfully applied", newApplication });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};

exports.getAllApplications = async (req, res) => {
  try {
    let allApplications = await applicationModel.find();
    res.status(200).json(allApplications);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};
