import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import routes from './routes/index.js';
import errorMiddleware from './app/Http/Middleware/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/public', express.static('public'));

app.use('/api', routes);

app.use(errorMiddleware);

export default app;
