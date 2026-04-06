import jwt, { JwtPayload } from "jsonwebtoken";

export interface ValidatedJwt extends JwtPayload {
  sub: string;
  tenantId: string;
  roles: string[];
}

export function validateJwt(token: string, publicKey: string): ValidatedJwt {
  const payload = jwt.verify(token, publicKey, {
    algorithms: ["RS256"]
  }) as ValidatedJwt;
  if (!payload.sub || !payload.tenantId) {
    throw new Error("Invalid JWT payload");
  }
  return payload;
}
