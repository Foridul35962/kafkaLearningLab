import express from "express"
import { publishProductCreated } from "./kafka/producer.js"

const app = express()

app.use(express.json())

app.use(express.urlencoded({ extended: false }))

app.get("/", (req, res) => {
    res.send("product server is running...")
})

app.get("/product-create", async (req, res) => {
    await publishProductCreated({ id: crypto.randomUUID.toString(), name: "abc", price: 123 })
    res.send("product created")
})

export default app