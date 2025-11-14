import { faker } from "@faker-js/faker";
import fs from "node:fs";
import path from "node:path";

const count = Number.parseInt(process.argv[2] ?? "1000", 10);

const customerSegments = ["Retail", "Wholesale", "Marketplace", "Enterprise", "VIP"];
const fulfillmentChannels = ["FBA", "3PL", "Dropship", "Merchant Fulfilled"];
const shippingServices = [
  "Prime 1-Day",
  "Prime 2-Day",
  "Same-Day Local",
  "Standard Ground",
  "Expedited Air"
];
const warehouses = ["ATL-1", "DFW-2", "JFK-3", "LAX-5", "ORD-4"];
const orderStatuses = ["Ready for pickup", "Fulfilled", "Unfulfilled"];
const paymentStatuses = ["Paid", "Pending", "Refunded", "Partially refunded"];
const returnStatuses = ["None", "Requested", "Authorized", "Received"];
const couponCodes = [null, "WELCOME10", "VIPONLY", "SPRING24"];

const staff = ["Morgan Blythe", "Harper Singh", "Riley Nguyen", "Taylor Chen", "Jordan Patel"];

function randomFrom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function createOrder(index) {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    id: `#${faker.number.int({ min: 100000, max: 999999 })}`,
    purchased: faker.commerce.productName(),
    items: faker.number.int({ min: 1, max: 5 }),
    customer: `${firstName} ${lastName}`,
    customer_email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    customer_segment: randomFrom(customerSegments),
    fulfillment_channel: randomFrom(fulfillmentChannels),
    shipping_service: randomFrom(shippingServices),
    warehouse: randomFrom(warehouses),
    order_status: randomFrom(orderStatuses),
    payment_status: randomFrom(paymentStatuses),
    payment_method: `****${faker.number.int({ min: 1000, max: 9999 })}`,
    tracking_number: `TRK${faker.number.int({ min: 1000000000, max: 9999999999 })}`,
    assigned_to: randomFrom(staff),
    return_status: randomFrom(returnStatuses),
    coupon_code: randomFrom(couponCodes),
    gift: faker.datatype.boolean(),
    notes: `${firstName} prefers ${randomFrom([
      "prime 1-day",
      "prime 2-day",
      "same-day local",
      "standard ground",
      "expedited air"
    ])}.`
  };
}

const orders = Array.from({ length: count }, (_, i) => createOrder(i));

const outDir = path.join("data");
const outPath = path.join(outDir, `orders-ecommerce-${count}.json`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(orders, null, 2));

console.log(`Generated ${orders.length} orders -> ${outPath}`);

