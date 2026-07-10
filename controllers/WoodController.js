const Wood = require("../models/Wood");

// GET all products
exports.getWoods = async (req, res) => {
  try {
    const woods = await Wood.find();
    res.json(woods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD product
exports.createWood = async (req, res) => {
  try {
    const wood = new Wood(req.body);
    const savedWood = await wood.save();
    res.status(201).json(savedWood);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE product
exports.updateWood = async (req, res) => {
  try {
    const updatedWood = await Wood.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedWood) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedWood);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE product
exports.deleteWood = async (req, res) => {
  try {
    const deletedWood = await Wood.findByIdAndDelete(req.params.id);

    if (!deletedWood) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};