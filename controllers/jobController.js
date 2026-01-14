const jobModel = require("../models/jobModel");

exports.addJob = async (req, res) => {
  try {
    let {
      jobId,
      jobRole,
      jobDesc,
      publishedDate,
      lastDate,
      salary,
      experiance,
    } = req.body;

    let newJob = new jobModel({
      jobId,
      jobRole,
      jobDesc,
      publishedDate,
      lastDate,
      salary,
      experiance,
    });

    await newJob.save();

    res.status(201).json({ message: "Successfully, Added", newJob });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Somthing went wrong in server" });
  }
};

exports.getJobs = async (req, res) => {
  try {
    let alljobs = await jobModel.find();
    res.status(200).json(alljobs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Somthing went wrong in server" });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    let { id } = req.params;
    let deletedJob = await jobModel.findByIdAndDelete({ _id: id });
    res.status(200).json({ message: "successfully deleted", deletedJob });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Somthing went wrong in server" });
  }
};
