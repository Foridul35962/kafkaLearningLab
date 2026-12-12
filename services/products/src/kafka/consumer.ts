import { consumer } from "../config/kafka.js"

export const startProductsConsumer = async () => {
    await consumer.connect()

    await consumer.subscribe({
        topic: "inventory-created",
        fromBeginning: false
    })

    await consumer.run({
        eachMessage: async ({ message }) => {
            if (!message.value) {
                return
            }

            const inventory = JSON.parse(message.value.toString())

            console.log('inventory created from product service', inventory)
        }
    })
}