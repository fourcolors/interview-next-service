/**
 * LiveKit Access Token API Route
 *
 * Generates LiveKit access tokens for clients to join interview rooms.
 * Called by the /call page to authenticate users before establishing a WebSocket
 * connection to the LiveKit server.
 *
 * Query parameters:
 * - room: The LiveKit room name to join
 * - username: The participant's identity/display name
 *
 * Response format:
 * - Success (200): { token: string }
 * - Error (400): { error: string } - Missing or invalid parameters
 * - Error (500): { error: string } - Server misconfiguration (missing env vars)
 *
 * Security:
 * - Tokens are never cached (revalidate = 0)
 * - Responses include Cache-Control: no-store header
 * - API credentials validated before token generation
 */

import { NextRequest, NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";
import {
  API_QUERY_PARAMS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  LIVEKIT_TOKEN_GRANTS,
  NEXT_CONFIG,
} from "@/lib/constants";

export const revalidate = NEXT_CONFIG.REVALIDATE_NEVER;

export async function GET(req: NextRequest) {
  const room = req.nextUrl.searchParams.get(API_QUERY_PARAMS.ROOM);
  const username = req.nextUrl.searchParams.get(API_QUERY_PARAMS.USERNAME);
  if (!room) {
    return NextResponse.json(
      { error: ERROR_MESSAGES.MISSING_ROOM },
      { status: HTTP_STATUS.BAD_REQUEST },
    );
  } else if (!username) {
    return NextResponse.json(
      { error: ERROR_MESSAGES.MISSING_USERNAME },
      { status: HTTP_STATUS.BAD_REQUEST },
    );
  }

  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const wsUrl = process.env.LIVEKIT_URL;

  if (!apiKey || !apiSecret || !wsUrl) {
    return NextResponse.json(
      { error: ERROR_MESSAGES.SERVER_MISCONFIGURED },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR },
    );
  }

  const at = new AccessToken(apiKey, apiSecret, { identity: username });
  at.addGrant({
    ...LIVEKIT_TOKEN_GRANTS,
    room: room,
  });

  return NextResponse.json(
    { token: await at.toJwt() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
