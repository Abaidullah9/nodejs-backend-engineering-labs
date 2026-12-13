import express from 'express';
import { Request, Response } from 'express';
require('dotenv').config();
import * as config from './source/config/database';
import router from './source/route/index';
import { responseHandler } from './middleware/response-handler';

const cors = require('cors');
const app = express();

app.use(express.json({ limit: '5mb' }));

// Response hygiene: never cache API responses
app.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  next();
});

app.use(cors());
app.use(responseHandler);

app.get('/', (_req: Request, res: Response) => {
  res.send('booking service');
});

app.use('/api', router);

const port = process.env.PORT;
app.listen(port, () => {
  console.log('server up and running on PORT :', port);
});
