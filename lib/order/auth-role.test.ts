import { expect, test } from "bun:test";
import { customerAuthBody } from "./auth-role";

test("a website sign-in says it is a customer", () => {
  expect(customerAuthBody({ identifier: "a@x.com", password: "pw" })).toEqual({
    identifier: "a@x.com",
    password: "pw",
    role: "CUSTOMER",
  });
  expect(customerAuthBody({ email: "a@x.com", intent: "reset" })).toEqual({
    email: "a@x.com",
    intent: "reset",
    role: "CUSTOMER",
  });
});

test("it does not change the object it is given", () => {
  const body = { email: "a@x.com", code: "123456" };
  customerAuthBody(body);
  expect(body).toEqual({ email: "a@x.com", code: "123456" });
});
