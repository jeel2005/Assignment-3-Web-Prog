// Export the database address from db.js using module.exports (CRUD_Part-1 and MongoDB slides).

// dotenv reads the .env file and puts the values into process.env
require('dotenv').config();

// Reading the secret values from process.env
let username = process.env.DB_USERNAME;
let password = process.env.DB_PASSWORD;
let host = process.env.DB_HOST;
let dbName = process.env.DB_NAME;

if (!username || !password || !host || !dbName) {
  console.log('Database settings are missing. Check your .env file.');
}

// MongoDB connection format from the slides, using mongodb+srv:// for Atlas.
let URI = 'mongodb+srv://' + username + ':' + password + '@' + host + '/' + dbName;
// Module.exports - CRUD_Part-1 example (config/db.js)
module.exports = { "URI": URI };
