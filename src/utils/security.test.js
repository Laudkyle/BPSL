import { safeUrl, isValidEmail, isValidPhone, cleanText } from "./security";

test("safeUrl only allows http(s) links", () => {
  expect(safeUrl("https://res.cloudinary.com/a.pdf")).toBe("https://res.cloudinary.com/a.pdf");
  expect(safeUrl("javascript:alert(1)")).toBe("#");
  expect(safeUrl(" JaVaScRiPt:alert(1)")).toBe("#");
  expect(safeUrl("data:text/html,<script>alert(1)</script>")).toBe("#");
  expect(safeUrl(null)).toBe("#");
});

test("email and phone validation", () => {
  expect(isValidEmail("ama@example.com")).toBe(true);
  expect(isValidEmail("not-an-email")).toBe(false);
  expect(isValidEmail("a@b.com<script>")).toBe(false);
  expect(isValidPhone("+233 24 412 3456")).toBe(true);
  expect(isValidPhone("0244123456")).toBe(true);
  expect(isValidPhone("123")).toBe(false);
  expect(isValidPhone("024<b>4123456")).toBe(false);
});

test("cleanText strips control characters and caps length", () => {
  expect(cleanText("  hi\u0000there ")).toBe("hithere");
  expect(cleanText("x".repeat(600), 100)).toHaveLength(100);
});
