"use strict";

const { clearUsers } = require("./users");
const { registerUser, loginUser } = require("./auth");
const { verifyToken } = require("./token");

async function solve() {
  clearUsers();

  const registeredUser = await registerUser({
    name: "El Houssine Zahi",
    email: "elhoussine@example.com",
    password: "StrongPass123"
  });

  const loginResult = await loginUser({
    email: "elhoussine@example.com",
    password: "StrongPass123"
  });

  const verifiedToken = verifyToken(loginResult.token);

  return {
    registeredUser,
    token: loginResult.token,
    verifiedToken
  };
}

if (require.main === module) {
  solve()
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = {
  solve
};
