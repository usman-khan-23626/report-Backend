import express from "express";
import { addReport,allreports } from "../controller/userController.js";
import { upload } from "../upload.js";

export  const userrouter = express.Router()

userrouter.post("/add",upload.single("photo") ,addReport )
userrouter.get ("/allreport",allreports)