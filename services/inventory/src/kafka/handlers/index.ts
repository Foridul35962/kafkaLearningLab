import { handleProductCreated } from "./product-created.handler.js";
import { handleProductDeleted } from "./product-deleted.handler.js";
import { handleProductUpdated } from "./product-updated.handler.js";

export const eventHandlers: Record<
  string,
  (data: any) => Promise<void>
> = {
  "product-created": handleProductCreated,
  "product-updated": handleProductUpdated,
  "product-deleted": handleProductDeleted,
};