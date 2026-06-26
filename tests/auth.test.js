"use strict";

const bcrypt = require("bcryptjs");
const { clearUsers, findUserByEmail } = require("../src/users");
const { registerUser, loginUser } = require("../src/auth");
const { verifyToken } = require("../src/token");

beforeEach(() => {
  clearUsers();
});

describe("auth", () => {
  test("successful user registration", async () => {
    const user = await registerUser({
      name: "Alice",
      email: "alice@example.com",
      password: "StrongPass123"
    });

    expect(user).toEqual({
      id: expect.any(String),
      name: "Alice",
      email: "alice@example.com"
    });

    const storedUser = findUserByEmail("alice@example.com");
    expect(storedUser).toBeTruthy();
    expect(storedUser.passwordHash).not.toBe("StrongPass123");
    expect(await bcrypt.compare("StrongPass123", storedUser.passwordHash)).toBe(true);
  });

  test("duplicate email rejection", async () => {
    await registerUser({
      name: "Alice",
      email: "alice@example.com",
      password: "StrongPass123"
    });

    await expect(
      registerUser({
        name: "Bob",
        email: "alice@example.com",
        password: "StrongPass123"
      })
    ).rejects.toThrow("Email already exists");
  });

  test("weak password rejection", async () => {
    await expect(
      registerUser({
        name: "Alice",
        email: "alice@example.com",
        password: "weak"
      })
    ).rejects.toThrow("Password must be at least 8 characters long");
  });

  test("successful login", async () => {
    await registerUser({
      name: "Alice",
      email: "alice@example.com",
      password: "StrongPass123"
    });

    const result = await loginUser({
      email: "alice@example.com",
      password: "StrongPass123"
    });

    expect(result.user).toEqual({
      id: expect.any(String),
      name: "Alice",
      email: "alice@example.com"
    });
    expect(result.token).toEqual(expect.any(String));
    expect(verifyToken(result.token)).toMatchObject({
      email: "alice@example.com",
      name: "Alice"
    });
  });

  test("wrong password rejection", async () => {
    await registerUser({
      name: "Alice",
      email: "alice@example.com",
      password: "StrongPass123"
    });

    await expect(
      loginUser({
        email: "alice@example.com",
        password: "WrongPass123"
      })
    ).rejects.toThrow("Invalid email or password");
  });

  test("invalid inputs", async () => {
    await expect(
      registerUser({
        name: "A",
        email: "not-an-email",
        password: "123"
      })
    ).rejects.toThrow("Name must be at least 2 characters long; Email is invalid; Password must be at least 8 characters long");
  });
});
