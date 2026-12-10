import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.TIDB_HOST,

  user: process.env.TIDB_USER,

  password: process.env.TIDB_PASSWORD,

  database: process.env.TIDB_DATABASE,

  port: Number(process.env.TIDB_PORT || 4000),

  ssl: {
    minVersion: "TLSv1.2",
  },

  waitForConnections: true,

  connectionLimit: 10,

  queueLimit: 0,
});

export default pool;