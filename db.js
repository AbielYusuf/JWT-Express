import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
  host      : 'localhost',
  user      : 'root',
  database  : 'db_sarpras',
  password  : 'abielyusuf10',
  port      : 3307
});

export default connection;