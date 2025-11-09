/**
 * Test Suite: Questionnaire Prompt Builder API Route
 *
 * This test suite validates the prompt management endpoints used for creating
 * and retrieving interview prompts in the AI interview system.
 *
 * Test coverage:
 * - GET endpoint: Retrieves the most recent prompt
 * - POST endpoint: Creates new prompts with validation
 * - Error handling: Missing fields, invalid JSON, type validation
 * - Integration: End-to-end POST-then-GET workflow
 *
 * Test setup:
 * - Uses in-memory storage (shared state between tests)
 * - No mocking required for storage layer
 * - Tests run against actual route handlers
 *
 * Important notes:
 * - Tests share the same in-memory prompts array
 * - GET tests assume at least one prompt exists from previous POST tests
 * - Order of test execution may affect results due to shared state
 *
 * @module api/questionnaire-prompt-builder/tests
 */

import { describe, it, expect } from "vitest";
import { GET, POST } from "./route";
import {
  API_ROUTES,
  HTTP_STATUS,
  ERROR_MESSAGES
} from "@/lib/constants";
import { buildFullUrl } from "@/lib/urls";

describe(`GET ${API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER}`, () => {
  /**
   * Verifies that the GET endpoint returns the most recently created prompt.
   * Expects a prompt object with a non-empty string value.
   */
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
  /**
   * Verifies successful prompt creation with all required fields.
   * Expects a 201 status and a complete prompt object with timestamp.
   */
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

  /**
   * Verifies proper validation when the id field is missing.
   * Expects a 400 Bad Request with appropriate error message.
   */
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

  /**
   * Verifies proper validation when the prompt field is missing.
   * Expects a 400 Bad Request with appropriate error message.
   */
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

  /**
   * Verifies proper error handling for malformed JSON in request body.
   * Expects a 400 Bad Request with parse error message.
   */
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

  /**
   * Integration test verifying the complete POST-then-GET workflow.
   * Creates a prompt via POST, then verifies it can be retrieved as the
   * latest prompt via GET.
   */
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
