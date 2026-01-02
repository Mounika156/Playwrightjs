const { test, expect } = require('@playwright/test');

let token;

test.beforeAll(async ({ request }) => {
  const loginResponse = await request.post(
    'https://rahulshettyacademy.com/api/ecom/auth/login',
    {
      data: {
        userEmail: 'mounikared6@gmail.com',
        userPassword: 'Sairam@123',
      },
    }
  );

  expect(loginResponse.ok()).toBeTruthy();

  const loginResponseJson = await loginResponse.json();
  token = loginResponseJson.token;

  console.log('Token:', token);
});

test('token generated', async () => {
  expect(token).toBeTruthy();
});
