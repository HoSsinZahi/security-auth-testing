"use strict";

const bcrypt = require("bcryptjs");
const { addUser, findUserByEmail, normalizeEmail } = require("./users");
const { generateToken } = require("./token");

const SALT_ROUNDS = 10;

function formatValidationErrors(errors) {
  return errors.join("; ");
}

function validateRegistrationInput({ name, email, password }) {
  const errors = [];

  if (typeof name !== "string" || name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  const normalizedEmail = normalizeEmail(email);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(normalizedEmail)) {
    errors.push("Email is invalid");
  }

  if (typeof password !== "string" || password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  } else {
    if (!/[a-z]/.test(password)) {
      errors.push("Password must include a lowercase letter");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must include an uppercase letter");
    }
    if (!/[0-9]/.test(password)) {
      errors.push("Password must include a number");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    normalizedEmail
  };
}

async function registerUser({ name, email, password }) {
  const validation = validateRegistrationInput({ name, email, password });
  if (!validation.isValid) {
    throw new Error(formatValidationErrors(validation.errors));
  }

  if (findUserByEmail(validation.normalizedEmail)) {
    throw new Error("Email already exists");
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = {
    id: Date.now().toString(36),
    name: name.trim(),
    email: validation.normalizedEmail,
    passwordHash
  };

  addUser(user);

  return {
    id: user.id,
    name: user.name,
    email: user.email
  };
}

async function loginUser({ email, password }) {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || typeof password !== "string" || password.length === 0) {
    throw new Error("Email and password are required");
  }

  const user = findUserByEmail(normalizedEmail);
  if (!user) {
    throw new Error("Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken({
    sub: user.id,
    email: user.email,
    name: user.name
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
}

module.exports = {
  validateRegistrationInput,
  registerUser,
  loginUser,
  formatValidationErrors
};
