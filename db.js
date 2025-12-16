// import { Sequelize } from "sequelize";


// import { Sequelize } from "sequelize";

// export const sequelize = new Sequelize(
//   "auth-test",     // database name
//   "postgres",     // username
//   "password", // password
//   {
//     host: 'localhost',
//     dialect: "postgres",
//     logging: false, // disable console logging
//   }
// );
// sequelize.authenticate()
//   .then(() => console.log("Connected to PostgreSQL (Sequelize)"))
//   .catch(err => console.log("DB Error:", err));

import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "auth-test",
  password: "password",
  port: 5432,
});

pool.connect()
  .then(() => console.log("Connected to PostgreSQL (pg)"))
  .catch(err => console.error("Connection error:", err));