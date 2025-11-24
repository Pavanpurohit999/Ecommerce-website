import dotenv from "dotenv";
dotenv.config({
  path: ".env",
});
import connectDB from "./db/index.js";
import { app } from "./app.js";

const port = parseInt(process.env.PORT);

connectDB()
  .then(() => {
    app.listen(port || 3000, () => {
      console.log(`Server is running on PORT ${port || 3000}`);
    });

    app.on("error", (error) => {
      console.error("Error while connecting to database", error);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to database:", error.message);
    process.exit(1);
  });
