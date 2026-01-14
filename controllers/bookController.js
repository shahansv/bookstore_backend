const bookModel = require("../models/bookModel");

exports.AddBookController = async (req, res) => {
  console.log(req.user);
  try {
    let {
      title,
      author,
      noOfPages,
      imgURL,
      price,
      discountPrice,
      abstract,
      publisher,
      language,
      ISBN,
      category,
      // uploadedImages,=> files that are uploaded will only be available at req.files
    } = req.body;

    // empty array to store file names
    let imageArray = [];
    //getting file names from req.files and storeing it into imageArray

    req.files.forEach((eachFile) => {
      imageArray.push(eachFile.filename);
    });

    // userMail comes from token , we will decode the token in the middleware and updates the requested(add a new key named user and its value as email)
    let userMail = req.user;

    if (
      title &&
      author &&
      noOfPages &&
      imgURL &&
      price &&
      abstract &&
      publisher &&
      language &&
      ISBN &&
      category &&
      imageArray
    ) {
      //proceed to add data

      let existingBook = await bookModel.findOne({ title: title });

      //to check if any book same title is already added or not
      if (existingBook) {
        //error
        res
          .status(409)
          .json({ message: "Book with this title is already added" });
      } else {
        //proceed to add data
        let newBook = new bookModel({
          title,
          author,
          noOfPages,
          imgURL,
          price,
          discountPrice,
          abstract,
          publisher,
          language,
          ISBN,
          category,
          uploadedImages: imageArray,
          userMail,
        });

        await newBook.save();
        res.status(201).json({ message: "Successfully added", newBook });
      }
    } else {
      res.status(400).json({ message: "Fields are not filled" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};

exports.getAllBooksController = async (req, res) => {
  try {
    let searchKey = req.query.search;

    let query = {
      title: {
        $regex: searchKey,
        $options: "i",
      },
    };

    let bookData = await bookModel.find(query);

    res.status(200).json({ message: "all book data fetched", bookData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};

exports.getSampleBookDataController = async (req, res) => {
  try {
    let sampleBookData = await bookModel.find().limit(4);

    res
      .status(200)
      .json({ message: "sample book data fetched", sampleBookData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};

exports.getSingleBook = async (req, res) => {
  try {
    let id = req.params.id;
    let singleBookData = await bookModel.findById({ _id: id });
    res.status(200).json({ message: "Book data fetched", singleBookData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};
