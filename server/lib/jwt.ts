import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET!;

export function sign(payload: any, expiresIn = "7d") {
  return jwt.sign(payload, SECRET, { expiresIn });
}

export function verify<T = any>(token: string): T {
  return jwt.verify(token, SECRET) as T;
}
