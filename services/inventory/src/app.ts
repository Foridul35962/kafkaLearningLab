import express from "express"
import { publishInventoryCreated } from "./kafka/producer.js"

const app = express()

app.use(express.json())

app.use(express.urlencoded({extended: false}))

app.get("/", (req, res) => {
    res.send("inventory server is running...")
})

app.get("/inventory", async(req, res)=>{
    await publishInventoryCreated({productId:crypto.randomUUID.toString(), quantity: 425})
    res.send("inventory created")
})

export default app