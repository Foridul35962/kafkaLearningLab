#!/bin/bash

set -e

echo "Creating Kafka topics..."

topics=(
  product-created
  product-updated
  product-deleted
  inventory-created
  inventory-updated
  inventory-deleted
)

for topic in "${topics[@]}"; do
  echo "Creating topic: $topic"

  /opt/kafka/bin/kafka-topics.sh \
    --bootstrap-server kafka:9092 \
    --create \
    --if-not-exists \
    --topic "$topic" \
    --partitions 1 \
    --replication-factor 1
done

echo "All Kafka topics initialized successfully!"
