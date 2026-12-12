import dotenv from "dotenv"
import app from "./src/app.js"
import { producer } from "./src/config/kafka.js"
import { startInventoryConsumer } from "./src/kafka/consumer.js"
dotenv.config()


const port = process.env.PORT || 5000

const startServer = async () => {
    try {
        await producer.connect()
        await startInventoryConsumer()

        app.listen(port, () => {
            console.log('inventory server is running..')
        })
    } catch (error) {
        console.log(error)
    }
}

startServer()