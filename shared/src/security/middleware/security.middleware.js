"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applySecurityMiddleware = applySecurityMiddleware;
function applySecurityMiddleware(app) {
    app.enableCors({
        origin: [/^http:\/\/localhost:\d+$/],
        credentials: true
    });
}
