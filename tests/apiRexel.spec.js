import { test, expect } from "@playwright/test";

test("Get and update delivery with authorization", async ({ request }) => {
  const baseUrl = "https://eu.dif-dev.red.rexelgroup.global:444";

  // 1. Get access token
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

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/json",
    "X-banner": "frx",
  };

  // 2. GET delivery
  const getResponse = await request.get(
    `${baseUrl}/api/v2/deliveries/12345`,
    {
      headers,
    },
  );

  expect(
    getResponse.ok(),
    `GET request failed: ${getResponse.status()} ${await getResponse.text()}`,
  ).toBeTruthy();

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  expect(getBody.deliveryId).toBe("12345");

  console.log("GET response:", getBody);
  console.log("Delivery ID:", getBody.deliveryId);
  console.log("Delivery Status:", getBody.status);
  console.log("Delivery Type:", getBody.deliveryType);

  // 3. PUT payload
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

  // 4. PUT delivery
  const putResponse = await request.put(
    `${baseUrl}/api/v2/deliveries/12345`,
    {
      data: payload,
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
    },
  );

  expect(
    putResponse.ok(),
    `PUT request failed: ${putResponse.status()} ${await putResponse.text()}`,
  ).toBeTruthy();

  expect(putResponse.status()).toBe(200);

  // 5. Read PUT response
  const putBody = await putResponse.json();

  expect(putBody.deliveryId).toBe("12345");

  console.log("PUT response:", putBody);
});
