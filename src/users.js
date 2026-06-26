"use strict";

const users = [];

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function clearUsers() {
  users.length = 0;
}

function findUserByEmail(email) {
  const normalizedEmail = normalizeEmail(email);
  return users.find((user) => user.email === normalizedEmail) || null;
}

function addUser(user) {
  users.push(user);
  return user;
}

module.exports = {
  users,
  clearUsers,
  findUserByEmail,
  addUser,
  normalizeEmail
};
