import { describe, it, expect } from "vitest";
import { GET, POST } from "./route";
import {
  API_ROUTES,
  HTTP_STATUS,
  ERROR_MESSAGES
} from "@/lib/constants";
import { buildFullUrl } from "@/lib/urls";

describe(`GET ${API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER}`, () => {
  it("should return the last prompt by default", async () => {
    const response = await GET();
    const data = await response.json();

    expect(data).toBeDefined();
    expect(data).toHaveProperty("prompt");
    expect(typeof data.prompt).toBe("string");
    expect(data.prompt.length).toBeGreaterThan(0);
  });
});

describe(`POST ${API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER}`, () => {
  it("should create a new prompt with valid data", async () => {
    const requestBody = {
      id: "test-prompt-1",
      prompt: "This is a test interview prompt",
    };

    const request = new Request(
      buildFullUrl(API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(HTTP_STATUS.CREATED);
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
      buildFullUrl(API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(data).toHaveProperty("error", ERROR_MESSAGES.INVALID_ID);
  });

  it("should return 400 when prompt is missing", async () => {
    const requestBody = {
      id: "test-prompt-2",
    };

    const request = new Request(
      buildFullUrl(API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(data).toHaveProperty("error", ERROR_MESSAGES.INVALID_PROMPT);
  });

  it("should return 400 when body is invalid JSON", async () => {
    const request = new Request(
      buildFullUrl(API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "invalid json",
      },
    );

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(data).toHaveProperty("error", ERROR_MESSAGES.PARSE_ERROR);
  });

  it("should create a prompt and retrieve it as the last prompt via GET", async () => {
    const requestBody = {
      id: "integration-test-prompt",
      prompt: "This is an integration test prompt for GET/POST flow",
    };

    const postRequest = new Request(
      buildFullUrl(API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      },
    );

    const postResponse = await POST(postRequest);
    const createdPrompt = await postResponse.json();

    expect(postResponse.status).toBe(HTTP_STATUS.CREATED);
    expect(createdPrompt.id).toBe(requestBody.id);
    expect(createdPrompt.prompt).toBe(requestBody.prompt);

    const getResponse = await GET();
    const getData = await getResponse.json();

    expect(getResponse.status).toBe(HTTP_STATUS.OK);
    expect(getData).toHaveProperty("prompt");
    expect(getData.prompt).toBe(requestBody.prompt);
  });
});
