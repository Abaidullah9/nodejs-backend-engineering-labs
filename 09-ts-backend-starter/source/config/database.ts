import mongoose, { Connection } from 'mongoose';

const dbAddress = process.env.DB_ADDRESS ?? "";
mongoose.connect(dbAddress);

const db: Connection = mongoose.connection;

db.on('error', (error) => console.log(error));
db.once('open', () => console.log('Database Connected: ' + dbAddress));
