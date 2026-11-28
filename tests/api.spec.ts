import { test, expect } from "@playwright/test";

test.describe("JSONPlaceholder API", () => {
  test("GET post returns correct data", async ({ request }) => {
    const response = await request.get(
      "https://jsonplaceholder.typicode.com/posts/1",
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    expect(body).toHaveProperty("title");
  });

  test("POST creates a new post", async ({ request }) => {
    const response = await request.post(
      "https://jsonplaceholder.typicode.com/posts",
      {
        data: {
          title: "My test post",
          body: "Hello from Playwright",
          userId: 1,
        },
      },
    );

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.title).toBe("My test post");
    expect(body.id).toBeDefined();
  });

  test("GET non-existent post returns 404", async ({ request }) => {
    const response = await request.get(
      "https://jsonplaceholder.typicode.com/posts/99999",
    );

    expect(response.status()).toBe(404);
  });

  test("GET user returns email and name", async ({ request }) => {
    const response = await request.get(
      "https://jsonplaceholder.typicode.com/users/1",
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.email).toBe("Sincere@april.biz");
    expect(body).toHaveProperty("email");
  });
});
