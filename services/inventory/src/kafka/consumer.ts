import { consumer } from "../config/kafka.js"
import { eventHandlers } from "./handlers/index.js"

export const startInventoryConsumer = async () => {
    await consumer.connect()

    await consumer.subscribe({
        topics: Object.keys(eventHandlers),
        fromBeginning: false
    })

    await consumer.run({
        eachMessage: async ({ topic, message }) => {
            if (!message.value) return;

            const handler = eventHandlers[topic];

            if (!handler) return;

            const data = JSON.parse(
                message.value.toString()
            );

            await handler(data);
        },
    })
}