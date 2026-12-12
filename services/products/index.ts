import dotenv from "dotenv"
import app from "./src/app.js"
import { producer } from "./src/config/kafka.js"
import { startProductsConsumer } from "./src/kafka/consumer.js"
dotenv.config()


const port = process.env.PORT || 5000

const startServer = async () => {
    try {
        await producer.connect()
        await startProductsConsumer()
    
        app.listen(port, () => {
            console.log('product server is running..')
        })
    } catch (error) {
        console.log(error)
    }
}

startServer()