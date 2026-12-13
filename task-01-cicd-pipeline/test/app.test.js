const request = require("supertest");
const app = require("../src/app");

describe("Node.js Demo Application API Tests", () => {

    // Test 1: Home endpoint
    test("GET / should return welcome message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "Welcome to Elevate Labs DevOps Internship!"
        );
        expect(response.body.project).toBe(
            "CI/CD Pipeline Automation"
        );
        expect(response.body.status).toBe("Running");
    });

    // Test 2: Health endpoint
    test("GET /health should return healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
        expect(typeof response.body.uptime).toBe("number");
    });

    // Test 3: Application information endpoint
    test("GET /api/info should return application information", async () => {
        const response = await request(app).get("/api/info");

        expect(response.statusCode).toBe(200);
        expect(response.body.application).toBe("Node.js Demo App");
        expect(response.body.version).toBe("1.0.0");
        expect(response.body.environment).toBe(
            process.env.NODE_ENV || "development"
        );
    });

});