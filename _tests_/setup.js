// ============================
// GLOBAL MIDDLEWARE MOCKS
// ============================

// mock global rate limiter
jest.mock("../middleWare/rateLimiter", () => ({
  globalLimiter: (req, res, next) => next(),
}));

// mock token limiter middleware
jest.mock("../middleWare/tokenLimiter", () => {
  return jest.fn((req, res, next) => next());
});


// ============================
// USER MODEL MOCK (IMPORTANT)
// ============================

// Mock User as a constructor (required for new User())
jest.mock("../models/User", () => {
  return function User(data) {
    return {
      ...data,
      save: jest.fn().mockResolvedValue(data),
    };
  };
});


// ============================
// BCRYPT MOCK
// ============================

jest.mock("bcryptjs", () => ({
  genSalt: jest.fn(),
  hash: jest.fn(),
  compare: jest.fn(),
}));


// ============================
// RESET & STATIC METHODS
// ============================

beforeEach(() => {
  const User = require("../models/User");

  // mock static mongoose methods
  User.find = jest.fn();
  User.findOne = jest.fn();
  User.findByIdAndUpdate = jest.fn();

  jest.clearAllMocks();
});
