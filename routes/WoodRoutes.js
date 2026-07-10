const express = require("express");
const router = express.Router();

const {
  getWoods,
  createWood,
  updateWood,
  deleteWood,
} = require("../controllers/WoodController");

router.get("/", getWoods);
router.post("/", createWood);
router.put("/:id", updateWood);
router.delete("/:id", deleteWood);

module.exports = router;