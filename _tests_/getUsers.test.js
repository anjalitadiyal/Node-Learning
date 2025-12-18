const request = require("supertest");
const app = require("../index");

const User = require("../models/User");
const bcrypt = require("bcryptjs");



// ================= GET USERS =================
describe("GET /users/getUsers", () => {
  test("should return all users without password", async () => {
    User.find.mockReturnValue({
      select: jest.fn().mockResolvedValue([
        {
          name: "Anjali",
          email: "anjali@test.com",
        },
      ]),
    });

    const res = await request(app).get("/users/getUsers");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([
      {
        name: "Anjali",
        email: "anjali@test.com",
      },
    ]);
  });
});



// ================= CREATE USER =================
describe("POST /users/createUser", () => {
  test("should create a new user", async () => {
    User.findOne.mockResolvedValue(null);
    bcrypt.genSalt.mockResolvedValue("salt");
    bcrypt.hash.mockResolvedValue("hashedPassword");


    const res = await request(app)
      .post("/users/createUser")
      .send({
        name: "Anjali",
        email: "anjali@test.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe("User created successfully");
  });
});
