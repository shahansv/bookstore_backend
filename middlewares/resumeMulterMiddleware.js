const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, callBack) => {
    callBack(null, "./uploads");
  },

  filename: (req, file, callBack) => {
    let date = Date.now();
    callBack(null, `BookStore-resume-${date}-${file.originalname}`);
  },
});

const fileFilter = (req, file, callBack) => {
  if (file.mimetype == "application/pdf") {
    callBack(null, true);
  } else {
    callBack(null, false);
  }
};

const resumeMulterConfig = multer({ storage, fileFilter });

module.exports = resumeMulterConfig;
