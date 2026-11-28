// Based on the routes/book.js example from CRUD_Part-1.

// Router setup - CRUD_Part-1 example (routes/book.js)
let express = require('express');
let router = express.Router();

// Connect the router to the model (CRUD_Part-1, routes/book.js).
let Recipe = require('../models/recipe');

// The categories shown in the form drop-down
let categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];

// Read and display all recipes.
// Based on CRUD_Part-1, MongoDB and Chapter 10 slides.
// Arrow function from Demo/fat-arrow.js.
router.get('/', async (req, res, next) => {
    try {
        const recipeList = await Recipe.find();
        res.render('recipes/list', {
            title: 'Recipes',
            recipeList: recipeList
        });
    }
    catch (err) {
        console.log(err);
        next(err);
    }
});

// Display a single recipe using its ID.
router.get('/view/:id', async (req, res, next) => {
    try {
        let recipe = await Recipe.findById(req.params.id);
        res.render('recipes/view', {
            title: recipe.name,
            recipe: recipe
        });
    }
    catch (err) {
        next(err);
    }
});

// Display the empty add recipe form using res.render() (CRUD_Part-1).
router.get('/add', (req, res, next) => {
    res.render('recipes/form', {
        title: 'Add Recipe',
        heading: 'Add a Recipe',
        action: '/recipes/add',
        categories: categories,
        item: { name: '', category: 'Dinner', cookTime: '', description: '', ingredients: '', instructions: '' }
    });
});

// Save a new recipe from req.body using save() (MongoDB slides).
// Redirect back to the recipes list.
router.post('/add', async (req, res, next) => {
    try {
        let newRecipe = new Recipe({
            name: req.body.name,
            category: req.body.category,
            cookTime: req.body.cookTime,
            description: req.body.description,
            ingredients: req.body.ingredients,
            instructions: req.body.instructions
        });
        await newRecipe.save();
        res.redirect('/recipes');
    }
    catch (err) {
        next(err);
    }
});

// Use findById() and req.params.id to fill the edit form with existing recipe details.
router.get('/edit/:id', async (req, res, next) => {
    try {
        let recipe = await Recipe.findById(req.params.id);
        res.render('recipes/form', {
            title: 'Edit Recipe',
            heading: 'Edit Recipe',
            action: '/recipes/edit/' + recipe._id,
            categories: categories,
            item: recipe
        });
    }
    catch (err) {
        next(err);
    }
});

// Find the recipe by ID, update its fields using req.body and save the changes (MongoDB slides).
router.post('/edit/:id', async (req, res, next) => {
    try {
        let recipe = await Recipe.findById(req.params.id);
        recipe.name = req.body.name;
        recipe.category = req.body.category;
        recipe.cookTime = req.body.cookTime;
        recipe.description = req.body.description;
        recipe.ingredients = req.body.ingredients;
        recipe.instructions = req.body.instructions;
        await recipe.save();
        res.redirect('/recipes');
    }
    catch (err) {
        next(err);
    }
});

// Display a confirmation page before deleting the recipe.
router.get('/delete/:id', async (req, res, next) => {
    try {
        let recipe = await Recipe.findById(req.params.id);
        res.render('recipes/delete', {
            title: 'Delete Recipe',
            recipe: recipe
        });
    }
    catch (err) {
        next(err);
    }
});

// Delete the recipe after the user confirms.
router.post('/delete/:id', async (req, res, next) => {
    try {
        await Recipe.deleteOne({ _id: req.params.id });
        res.redirect('/recipes');
    }
    catch (err) {
        next(err);
    }
});

module.exports = router;
