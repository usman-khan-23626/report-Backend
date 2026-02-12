import Report from "../modle/reportmodle.js"

export const addReport = async (req, res) => {
    try {
        const user = req.body

        const photo = req.file
        if (!user.name || !user.rollnumber || !user.discription || !user.clas || !photo) {
            return res.status(400).json("some thing is missing")
        }
        const correctname = user.name.length > 3
        if (!correctname) {
            return res.status(400).json("name must be greater than 4 digit")
        }

        const newreport = new Report({
            name: user.name,
            clas: user.clas,
            rollnumber: user.rollnumber,
            discription: user.discription,
            photo: req.file.path
        })

        await newreport.save()

        res.json({
            success: true,
            message: "report submitt successfully"
        })
    }
    catch (error) {
        console.error("report not saved", error)
        res.status(500).json({ message: "Report not saved", error: error.message })
    }
}


export const allreports = async (req, res) => {
    try {
        const allrecord = await Report.find()
        res.send(allrecord)
    } catch (error) {
        console.error("request denied", error)
    }
} 