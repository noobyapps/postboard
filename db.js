const Database = require("better-sqlite3");
const db = new Database("postboard.db");
module.exports = db;
