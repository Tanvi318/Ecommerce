const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cartController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, cartController.addToCart);

router.get("/", authMiddleware, cartController.getUserCart);

router.put("/:id", authMiddleware, cartController.updateCart);

router.delete("/:id", authMiddleware, cartController.deleteCartItem);

module.exports = router;