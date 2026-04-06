import { JwtPayload } from "jsonwebtoken";
export interface ValidatedJwt extends JwtPayload {
    sub: string;
    tenantId: string;
    roles: string[];
}
export declare function validateJwt(token: string, publicKey: string): ValidatedJwt;
