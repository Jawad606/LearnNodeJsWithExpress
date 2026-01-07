import mongoose from "mongoose";

mongoose
  .connect("mongodb://localhost:27017/curd")
  .then(() => {
    console.log("DataBase Connected");
  })
  .catch((err) => {
    console.log("DataBase Not Connected", err);
  });
