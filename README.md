# The Recipe Box

A recipe collection website built using Node.js, Express, EJS, MongoDB (Mongoose) and Bootstrap. Users can view, add, edit and delete recipes.

## Features

- Home page with a logo and buttons to browse or add recipes.
- Shared navigation bar, header and footer.
- View all recipes or an individual recipe.
- Create, read, update and delete recipes (CRUD).
- Confirmation page before deleting a recipe.
- Required fields validated using Mongoose.


## Styling and Third-Party Sources

- Bootstrap 5 (https://getbootstrap.com) - styling and layout.
- Font Awesome (https://fontawesome.com) - icons.
- Custom CSS is located in `public/Content/app.css`.
- The logo was created using AI.

## Project Structure

- `server.js` - starts the server.
- `config/` - Express and database configuration.
- `models/recipe.js` - recipe schema and model.
- `routes/` - home page and recipe routes.
- `views/` - EJS pages and shared partials.
- `public/` - CSS and logo

## Recipe Fields

| Field | Type | Required |
|---|---|---|
| name | String | Yes |
| category | String | Yes |
| cookTime | Number | Yes |
| description | String | No |
| ingredients | String | Yes |
| instructions | String | Yes |

## Code References

Code references are included in the comments of each code file. These include the CRUD_Part-1 example, MongoDB slides, Chapter 8-10 slides and demo files.

AI was used to help with comments, code formatting, the logo, app name and README.