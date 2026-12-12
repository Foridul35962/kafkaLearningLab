import { producer } from "../config/kafka.js"

export const publishInventoryCreated = async(inventory:{
    productId: string,
    quantity: number
})=>{
    await producer.send({
        topic:"inventory-created",
        messages: [{
            key: inventory.productId,
            value: JSON.stringify(inventory)
        }]
    })
}