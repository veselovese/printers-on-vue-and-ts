import type { Figure } from "./figure/figures";

export class PrinterError extends Error {
    constructor(message: string, public figure: Figure, public remaininglength: number) {
        super(message);
    }
}