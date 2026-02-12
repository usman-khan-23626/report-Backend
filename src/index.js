import express from "express"
import dbconnection from "./dbConnection.js"
import { userrouter } from "./routers/userrouter.js"
import cookieparser from "cookie-parser"
import corsMiddleware from "./midleware/cors.middleware.js"

const app = express()
app.use(corsMiddleware);
app.use("/uploads", express.static("uploads"));


app.use(cookieparser())

app.use(express.json())
dbconnection()
app.get("/", (req, res) => {
    res.send("welcome to the Anks-problem-portal")
})
app.use("/report", userrouter)
app.listen(4000, () => {
    console.log("server is running on the 4000 port")
})