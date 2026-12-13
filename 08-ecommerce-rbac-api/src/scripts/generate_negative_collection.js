const fs = require('fs');

const collection = {
  info: {
    name: "E-Commerce Negative API Tests",
    description: "Collection of edge cases and validation failures.",
    schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  item: [
    {
      name: "1. Brand Validations",
      item: [
        {
          name: "Create Brand - Missing Logo (400)",
          request: {
            method: "POST",
            header: [{ key: "Content-Type", value: "application/json" }],
            body: {
              mode: "raw",
              raw: JSON.stringify({ brandName: "No Logo Brand" }, null, 2)
            },
            url: { raw: "http://localhost:3000/api/brand", protocol: "http", host: ["localhost"], port: "3000", path: ["api", "brand"] }
          }
        }
      ]
    },
    {
      name: "2. Product Validations",
      item: [
        {
          name: "Create Product - Missing Brand ID (400)",
          request: {
            method: "POST",
            header: [{ key: "Content-Type", value: "application/json" }],
            body: {
              mode: "raw",
              raw: JSON.stringify({ productName: "Test", productDescription: "Desc", categoryId: "64e8e192f1a2b3c4d5e6f7a8" }, null, 2)
            },
            url: { raw: "http://localhost:3000/api/product", protocol: "http", host: ["localhost"], port: "3000", path: ["api", "product"] }
          }
        }
      ]
    },
    {
      name: "3. Cart Validations",
      item: [
        {
          name: "Create Cart - Invalid Subtotal (400)",
          request: {
            method: "POST",
            header: [{ key: "Content-Type", value: "application/json" }],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                userId: "64e8e192f1a2b3c4d5e6f7a8",
                products: [{
                  productId: "64e8e192f1a2b3c4d5e6f7a8",
                  quantityOrderedByUser: 2,
                  subtotal: "InvalidNumber"
                }]
              }, null, 2)
            },
            url: { raw: "http://localhost:3000/api/cart", protocol: "http", host: ["localhost"], port: "3000", path: ["api", "cart"] }
          }
        }
      ]
    },
    {
      name: "4. Order Validations",
      item: [
        {
          name: "Create Order - Missing Shipping Address (400)",
          request: {
            method: "POST",
            header: [{ key: "Content-Type", value: "application/json" }],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                userId: "64e8e192f1a2b3c4d5e6f7a8",
                cartId: "64e8e192f1a2b3c4d5e6f7a8",
                paymentMethod: "credit_card"
              }, null, 2)
            },
            url: { raw: "http://localhost:3000/api/order", protocol: "http", host: ["localhost"], port: "3000", path: ["api", "order"] }
          }
        }
      ]
    },
    {
      name: "5. Payment Validations",
      item: [
        {
          name: "Create Payment - Missing Transaction ID (400)",
          request: {
            method: "POST",
            header: [{ key: "Content-Type", value: "application/json" }],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                orderId: "64e8e192f1a2b3c4d5e6f7a8",
                paymentMethod: "credit_card",
                currency: "USD",
                paidAmount: 50.00
              }, null, 2)
            },
            url: { raw: "http://localhost:3000/api/payment", protocol: "http", host: ["localhost"], port: "3000", path: ["api", "payment"] }
          }
        }
      ]
    },
    {
      name: "6. Security",
      item: [
        {
          name: "Unauthorized Access (401)",
          request: {
            method: "POST",
            header: [{ key: "Content-Type", value: "application/json" }],
            body: {
              mode: "raw",
              raw: JSON.stringify({ brandName: "Secure Brand" }, null, 2)
            },
            url: { raw: "http://localhost:3000/api/brand", protocol: "http", host: ["localhost"], port: "3000", path: ["api", "brand"] }
          }
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/Internship/Ecommerce/E-Commerce_Negative_Tests.postman_collection.json', JSON.stringify(collection, null, 2));
console.log('Successfully generated Postman Collection: E-Commerce_Negative_Tests.postman_collection.json');
