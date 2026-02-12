import cors from "cors"

const allowedorigin = [
    "http://localhost:5174",
    process.env.FRONTEND_LINK
].filter(Boolean);

const corsopition = {
    origin: (origin, callback) => {
        if (!origin) return callback(null, true
        )
        if (allowedorigin.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("not allowed by cors "))
        }
    }

}
const corsMiddleware = cors(corsopition)

export default corsMiddleware