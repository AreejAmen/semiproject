const { CategoryData } = require("../models/category");
const { NoteData } = require("../models/note");

const GetAllCategories = async (req, res) => {
  try {
    const current = req.currentUser; 
    if (!current) return;

    // بجيب كل الكاتيجوريز بتاعة اليوزر
    const categories = await CategoryData.find({ ownerUsername: current.user.username });

    return res.json(categories);
  } catch (err) {
    console.error("GetAllCategories error:", err);
    return res.status(500).json({ error: "Server error in GetAllCategories" });
  }
};


const CreateCategory = async (req, res) => {
  try {
    const current = req.currentUser;
    if (!current) return;

    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Category name required" });

    // بعمل الكاتيجوري واربطه باليوزر
    const newCategory = new CategoryData({ name, ownerUsername: current.user.username });
    await newCategory.save();

    return res.status(201).json(newCategory);
  } catch (err) {
    console.error("CreateCategory error:", err);
    return res.status(500).json({ error: "Server error in CreateCategory" });
  }
};


const DeleteCategory = async (req, res) => {
  try {
    const current = req.currentUser;
    if (!current) return;

    // هجيبه بال اى دى
    const category = await CategoryData.findOne({
      _id: req.params.id,
      ownerUsername: current.user.username,
    });

    if (!category) return res.status(404).json({ error: "Category not found" });

    const notesUsingCategory = await NoteData.findOne({
      categoryName: category.name,
      ownerUsername: current.user.username,
    });

    if (notesUsingCategory) {
      return res.status(400).json({ error: "Category in use" });
    }

    await CategoryData.deleteOne({ _id: category._id });
    return res.json({ message: "Category deleted successfully" });
  } catch (err) {
    console.error("DeleteCategory error:", err);
    return res.status(500).json({ error: "Server error in DeleteCategory" });
  }
};

module.exports = { GetAllCategories, CreateCategory, DeleteCategory };