const User = require("../../../models/User");

describe("User Model", () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  test("creates a valid user", async () => {
    const user = await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: "123456",
      role: "admin",
    });

    expect(user.name).toBe("John Doe");
    expect(user.email).toBe("john@example.com");
    expect(user.role).toBe("admin");
  });

  test("rejects duplicate email", async () => {
    await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: "123456",
    });

    await expect(
      User.create({
        name: "Duplicate User",
        email: "john@example.com",
        password: "123456",
      })
    ).rejects.toThrow(/duplicate|e11000/i);
  });

  test("rejects invalid role", async () => {
    await expect(
      User.create({
        name: "Wrong Role",
        email: "role@test.com",
        password: "123456",
        role: "superhero",
      })
    ).rejects.toThrow(/role/i);
  });

  test("rejects invalid email format", async () => {
    await expect(
      User.create({
        name: "Invalid Email",
        email: "not-an-email",
        password: "123456",
      })
    ).rejects.toThrow(/email/i);
  });

  test("rejects password shorter than 6 characters", async () => {
    await expect(
      User.create({
        name: "Short Password",
        email: "short@test.com",
        password: "12345",
      })
    ).rejects.toThrow(/password/i);
  });
});
