"use strict";

const { clearUsers, users } = require("../src/users");
const { solve } = require("../src/solve");

beforeEach(() => {
  clearUsers();
});

describe("solve", () => {
  test("solve full workflow", async () => {
    const result = await solve();

    expect(result.registeredUser).toEqual({
      id: expect.any(String),
      name: "El Houssine Zahi",
      email: "elhoussine@example.com"
    });

    expect(result.token).toEqual(expect.any(String));
    expect(result.verifiedToken).toMatchObject({
      email: "elhoussine@example.com",
      name: "El Houssine Zahi"
    });
    expect(users).toHaveLength(1);
  });
});
