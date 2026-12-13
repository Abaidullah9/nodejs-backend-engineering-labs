require('dotenv').config();

const server = require('express');
const connectDB = require('./config/db');
const routes = require('./routers');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = server();

app.use(server.json());
app.use(routes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT;

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
});
