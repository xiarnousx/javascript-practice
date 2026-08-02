export class ErrorUtils extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.errors = [];
        if (Array.isArray(message)) {
            this.errors = message;
        }
    }
}
