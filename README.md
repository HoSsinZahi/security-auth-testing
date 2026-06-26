# security-auth-testing

## Description
`security-auth-testing` is a beginner-friendly Node.js cybersecurity practice project for the jile.school Day 7 challenge, **Persist Pen Testing for Security**. It demonstrates secure user registration, password hashing, JWT-based authorization, and automated testing with Jest.

## Learning Objectives
- Build secure authentication flows in Node.js
- Hash passwords before storage with `bcryptjs`
- Issue and verify JWTs with `jsonwebtoken`
- Validate and reject weak or invalid inputs
- Practice test-driven security verification with Jest

## Technologies
- Node.js CommonJS
- Jest
- bcryptjs
- jsonwebtoken
- In-memory storage only
- No frontend
- No database

## Project Structure
```text
src/
  auth.js
  users.js
  token.js
  solve.js

tests/
  auth.test.js
  token.test.js
  solve.test.js
```

## Installation
```bash
npm install
```

## How to Run Tests
```bash
npm test
```

## How to Run Demo
```bash
node src/solve.js
```

## Security Concepts Learned
- Password hashing instead of plain-text password storage
- Duplicate account prevention using unique email checks
- Password strength validation
- JWT creation for authenticated sessions
- JWT verification for protected access
- Input validation and clean error messages
- Test coverage for security-sensitive behavior

## Author
EL HOUSSINE ZAHI
