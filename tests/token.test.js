"use strict";

const { generateToken, verifyToken } = require("../src/token");

describe("token", () => {
  test("JWT generation", () => {
    const token = generateToken({
      sub: "user-1",
      email: "alice@example.com",
      name: "Alice"
    });

    expect(token).toEqual(expect.any(String));
    expect(token.split(".")).toHaveLength(3);
  });

  test("JWT verification", () => {
    const token = generateToken({
      sub: "user-1",
      email: "alice@example.com",
      name: "Alice"
    });

    expect(verifyToken(token)).toMatchObject({
      sub: "user-1",
      email: "alice@example.com",
      name: "Alice"
    });
  });
});
