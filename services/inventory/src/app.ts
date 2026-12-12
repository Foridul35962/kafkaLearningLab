import express from "express"

const app = express()

app.use(express.json())

app.use(express.urlencoded({extended: false}))

app.get("/", (req, res) => {
    res.send("inventory server is running...")
})

export default app