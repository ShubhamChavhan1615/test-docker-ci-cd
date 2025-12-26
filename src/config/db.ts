import sql from "mssql";

const config: sql.config = {
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME!,
  server: process.env.DB_SERVER!,
  options: {
    encrypt: true,       // for Azure
    trustServerCertificate: true // for local
  }
};

let pool: sql.ConnectionPool | null = null;

export const getSqlPool = async (): Promise<sql.ConnectionPool> => {
  if (pool) return pool; // reuse connection

  pool = await sql.connect(config);
  console.log("✅ SQL Server connected");
  return pool;
};
