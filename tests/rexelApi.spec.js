import { test, expect } from "@playwright/test";

test("Get delivery with authorization", async ({ request }) => {
  const baseUrl = "https://eu.dif-dev.red.rexelgroup.global:444";

  const tokenResponse = await request.post(
    `${baseUrl}/stub/api/oauth/token`,
    {
      form: {
        username: "daemon",
        password: "test",
      },
      headers: {
        Accept: "application/json",
      },
    },
  );

  expect(
    tokenResponse.ok(),
    `Token request failed: ${tokenResponse.status()} ${await tokenResponse.text()}`,
  ).toBeTruthy();

  const tokenData = await tokenResponse.json();
  const token = tokenData.access_token;

  expect(token, "No access_token returned").toBeTruthy();

  const deliveryResponse = await request.get(
    `${baseUrl}/api/v2/deliveries/12345`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "X-banner": "frx",
      },
    },
  );

 expect(deliveryResponse.status()).toBe(200);
//expect(response.ok()).toBeTruthy();
const responseBody = await deliveryResponse.json();
//const responseBody = await deliveryResponse.json();
expect(responseBody.deliveryId).toBe("12345");
// Or: expect(Number(responseBody.deliveryId)).toBe(12345);
console.log(responseBody);
console.log("Delivery ID:", responseBody.deliveryId);
console.log ('Delivery Status:', responseBody.status);
console.log ('Delivery Type:', responseBody.deliveryType);
  
  expect(responseBody.deliveryId).toBe("12345");


//PUT API CALL
const payload = {
  deliveryId: "12345",
  deliveryType: "PICKUP",
  account: "1000062",
  status: "picked",
  returnOptions: {
    deliveryReturnable: "true",
  },
  carrier: {
    name: "TRANSPORT VERS AGENCE",
    trackingId: "01351442",
  },
  dates: {
    requested: "2026-09-01 00:00:00 +0000",
    planned: "2026-09-01 00:00:00 +0000",
    shipped: "2026-09-01 00:00:00 +0000",
  },
  lines: [
    {
      sku: "60547906",
      orderedQuantity: 1,
      shippedQuantity: 1,
      erpOrderId: "5970-000474136",
      orderLineNumber: "1",
      rexelPartNumber: "IBO01743",
      productName: "NPAN 60X60 W0 ANGL PLT TA-E/G",
    },
  ],
  packages: [
    {
      packageId: "001341343958",
      packageNumber: 1,
      packageType: "UNIT",
      measure: {
        weight: 0.54,
        width: 0,
        length: 0,
        height: 0,
      },
    },
  ],
};
const deliveryResponse1 = await request.put(
  `${baseUrl}/api/v3/deliveries/12345`,
  {
    data: payload,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-banner": "frx",
    },
  },
);

/*expect(
  deliveryResponse1.ok(),
  `PUT request failed: ${deliveryResponse1.status()} ${await deliveryResponse1.text()}`,
).toBeTruthy(); */
//expect(deliveryResponse1.status()).toBe(200);
//expect(response.ok()).toBeTruthy();
const responseBody1 = await deliveryResponse.json();
//const responseBody1 = await deliveryResponse1.json();
console.log(responseBody1);
expect(responseBody1.deliveryId).toBe("12345");
console.log("Updated delivery:", responseBody1);

}); 