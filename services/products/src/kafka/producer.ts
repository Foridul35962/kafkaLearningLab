import { producer } from "../config/kafka.js"

export const publishProductCreated = async (product: {
    id: string,
    name: string,
    price: number
}) => {
    await producer.send({
        topic: "product-created",
        messages: [{
            key: product.id,
            value: JSON.stringify(product)
        }]
    })
}

export const publishProductUpdated = async (product: {
    id: string;
    name: string;
    price: number;
}) => {
    await producer.send({
        topic: "product-updated",
        messages: [
            {
                key: product.id,
                value: JSON.stringify(product),
            },
        ],
    });
};