const multer = require("multer");

// STORAGE
const storage = multer.diskStorage({
  // --> Location to store files
  //Multer fuctions have 3 args, request, file, and a callback function
  //we describe the operations inside the callback functions
  destination: (req, file, callBack) => {
    callBack(null, "./uploads");
  },
  // --> Modify the filename
  filename: (req, file, callBack) => {
    let date = Date.now();
    callBack(null, `BookStore-${date}-${file.originalname}`);
  },
});

// FILL FILTER : to filter the file according to type ,size etc

const fileFilter = (req, file, callBack) => {
  //mimetype means file type(pdf,doc,png,jpeg,..)
  if (
    file.mimetype == "image/png" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image/jpg"
  ) {
    //proceed to save
    callBack(null, true);
  } else {
    //return an error
    callBack(null, false);
  }
};

const multerConfig = multer({ storage, fileFilter });

module.exports = multerConfig;
