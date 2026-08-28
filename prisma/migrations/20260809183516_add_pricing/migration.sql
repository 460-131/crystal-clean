-- Add pricing fields to Order
ALTER TABLE "Order" ADD COLUMN "pricePerItem" REAL NOT NULL DEFAULT 0;

ALTER TABLE "Order" ADD COLUMN "subtotal" REAL NOT NULL DEFAULT 0;