const mongoose = require("mongoose");

const purchaseSchema = mongoose.Schema({
  bookId: {
    type: String,
    required: true,
  },
  bookName: {
    type: String,
    required: true,
  },
  bookDesc: {
    type: String,
    required: true,
  },
  bookImage: {
    type: String,
    required: true,
  },
  buyerMail: {
    type: String,
    required: true,
  },
  sellerMail: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  discountPrice: {
    type: String,
    required: true,
  },
});

const purchaseModal = mongoose.model("purchases", purchaseSchema);

module.exports = purchaseModal;
