const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const server = require('express');
const connectDB = require('./config/db');
const routes = require('./routers');

const app = server();

app.use(server.json());
app.use(routes);

const port = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
});
