const purchaseModal = require("../models/purchaseModel");
const stripe = require("stripe")(process.env.stripeSecretkey);

exports.purchaseBook = async (req, res) => {
  try {
    let buyerMail = req.user;

    let {
      bookId,
      bookName,
      bookDesc,
      bookImage,
      sellerMail,
      price,
      discountPrice,
    } = req.body;

    let actualPrice = price - discountPrice;

    let line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: bookName,
            description: bookDesc,
            images: [bookImage],
            metadata: {
              title: bookName,
              sellerMail: sellerMail,
              bookId: bookId,
              price: price,
              discountPrice: discountPrice,
              buyerMail: buyerMail,
            },
          },
          unit_amount: Math.round(actualPrice * 100),
        },
        quantity: 1,
      },
    ];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "https://bookstore-sv.vercel.app/payment-success",
      cancel_url: "https://bookstore-sv.vercel.app/payment-failed",
    });

    if (
      bookId &&
      bookName &&
      bookDesc &&
      bookImage &&
      buyerMail &&
      sellerMail &&
      price &&
      discountPrice
    ) {
      let newPurchasedBook = new purchaseModal({
        bookId,
        bookName,
        bookDesc,
        bookImage,
        buyerMail,
        sellerMail,
        price,
        discountPrice,
      });

      await newPurchasedBook.save();
      res.status(200).json({ session: session });
    } else {
      res.status(400).json({ message: "Fields are not filled" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};
