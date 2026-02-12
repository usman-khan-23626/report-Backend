import mongoose from "mongoose"

export default async function dbconnection() {
    try {
        const connection = await mongoose.connect("mongodb://reporter:reporter123@localhost:27017/admin")
        if (connection) {
            console.log("database is connected")
        }

    } catch (error) {
        console.error("database is not connected ", error)
    }
}