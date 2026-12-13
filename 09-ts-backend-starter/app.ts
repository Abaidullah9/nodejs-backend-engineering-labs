import express from "express";
require("dotenv").config();
import { Request, Response, NextFunction } from "express";
import bodyParser from "body-parser";
import * as config from "./source/config/database"
import router from "./source/route/index"
import { responseHandler } from "./middleware/response-handler";
const cors = require("cors");
const app = express();
// import eventRoute from "./source/isc/event/event";
// import { responseHandler } from "./middleware/response-handler";
// const path = require('path');
// import { Path } from "./source/utility/helper/constants/path";

//files access
// app.use(`/${Path.USER_IMAGE}`, express.static(path.join(__dirname, 'uploads', Path.USER_IMAGE)));
// app.use('/uploads', express.static('uploads'));

// Body parser middleware
app.use(bodyParser.json({ limit: "50mb" }));
app.use(
  bodyParser.urlencoded({
    limit: "50mb",
    extended: true,
    parameterLimit: 100000000,
  })
);

// Middleware to prevent caching
const noCacheMiddleware = (req: Request, res: Response, next: NextFunction) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  next();
};

app.use(noCacheMiddleware);

app.use(cors());
app.use(responseHandler);
app.use(express.json());
config;
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World! user service");
});
app.use("/api", router);
// app.use("/event", eventRoute); //for inter-service-communication (multi service architecture)

const port = process.env.PORT;
app.listen(port, () => {
  console.log("server up and running on PORT :", port);
});
