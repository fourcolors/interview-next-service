import { describe, it, expect } from "vitest";
import { GET, POST } from "./route";

describe("GET /api/questionnaire-prompt-builder", () => {
  it("should return the last prompt by default", async () => {
    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder",
    );

    const response = await GET(request);
    const data = await response.json();

    expect(data).toBeDefined();
    expect(data).toHaveProperty("prompt");
    expect(typeof data.prompt).toBe("string");
    expect(data.prompt.length).toBeGreaterThan(0);
  });

  it("should return a specific prompt by id", async () => {
    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder?id=default",
    );

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty("prompt");
    expect(typeof data.prompt).toBe("string");
    expect(data.prompt).toContain("barbershop");
  });

  it("should return 404 when prompt id is not found", async () => {
    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder?id=nonexistent",
    );

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data).toHaveProperty(
      "error",
      "Prompt with id 'nonexistent' not found",
    );
  });
});

describe("POST /api/questionnaire-prompt-builder", () => {
  it("should create a new prompt with valid data", async () => {
    const requestBody = {
      id: "test-prompt-1",
      prompt: "This is a test interview prompt",
    };

    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data).toHaveProperty("id", requestBody.id);
    expect(data).toHaveProperty("prompt", requestBody.prompt);
    expect(data).toHaveProperty("createdAt");
    expect(new Date(data.createdAt)).toBeInstanceOf(Date);
  });

  it("should return 400 when id is missing", async () => {
    const requestBody = {
      prompt: "This is a test interview prompt",
    };

    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data).toHaveProperty("error", "Invalid or missing id");
  });

  it("should return 400 when prompt is missing", async () => {
    const requestBody = {
      id: "test-prompt-2",
    };

    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data).toHaveProperty("error", "Invalid or missing prompt");
  });

  it("should return 400 when body is invalid JSON", async () => {
    const request = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "invalid json",
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data).toHaveProperty("error", "Failed to parse request body");
  });

  it("should create a prompt and retrieve it via GET", async () => {
    // Step 1: Create a new prompt
    const requestBody = {
      id: "integration-test-prompt",
      prompt: "This is an integration test prompt for GET/POST flow",
    };

    const postRequest = new Request(
      "http://localhost:3000/api/questionnaire-prompt-builder",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const postResponse = await POST(postRequest);
    const createdPrompt = await postResponse.json();

    expect(postResponse.status).toBe(201);
    expect(createdPrompt.id).toBe(requestBody.id);
    expect(createdPrompt.prompt).toBe(requestBody.prompt);

    // Step 2: Get the prompt from the endpoint by ID
    const getRequest = new Request(
      `http://localhost:3000/api/questionnaire-prompt-builder?id=${requestBody.id}`,
    );
    const getResponse = await GET(getRequest);
    const getData = await getResponse.json();

    // Step 3: Verify GET correctly retrieved the created prompt
    expect(getResponse.status).toBe(200);
    expect(getData).toHaveProperty("prompt");
    expect(getData.prompt).toBe(requestBody.prompt);
  });
});
