"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUnitOfWork = void 0;
class PrismaUnitOfWork {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(fn) {
        return this.prisma.$transaction(fn);
    }
}
exports.PrismaUnitOfWork = PrismaUnitOfWork;
