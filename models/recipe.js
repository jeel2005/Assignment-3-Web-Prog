// Schema and model based on CRUD_Part-1 (models/book.js).
// Field types and constraints from the MongoDB slides.

const mongoose = require("mongoose");

// Fields for each recipe in the recipes collection.
let recipeSchema = new mongoose.Schema({
    name:         { type: String, required: true },
    category:     { type: String, required: true },
    cookTime:     { type: Number, required: true, min: 1 },
    description:  { type: String },
    ingredients:  { type: String, required: true },
    instructions: { type: String, required: true }
},
{
    collection: 'recipes'
});

module.exports = mongoose.model('Recipe', recipeSchema);
