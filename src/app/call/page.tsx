/**
 * Call Page - LiveKit Interview Room
 *
 * This page creates and manages a LiveKit video/audio room where interviewees connect
 * to participate in an AI-conducted interview. The AI agent fetches prompts from the
 * questionnaire-prompt-builder API and conducts the interview via audio.
 *
 * User Experience Flow:
 * 1. User lands on /call page
 * 2. Token is fetched from /api/token endpoint
 * 3. LiveKit room connection is established
 * 4. Video conference interface is displayed with participant tiles
 * 5. User can interact with audio/video controls via the control bar
 * 6. AI agent joins the room and conducts the interview based on saved prompts
 *
 * State Management:
 * - useRoom hook manages token fetching and room connection lifecycle
 * - RoomContext provides room instance to all LiveKit components
 * - Component displays loading state while token is being retrieved
 *
 * Key Dependencies:
 * - @livekit/components-react - Pre-built UI components for LiveKit
 * - @livekit/components-styles - Default styling for LiveKit components
 * - useRoom hook - Custom hook for room connection management
 * - LIVEKIT_DEFAULTS - Configuration constants (room name, user name)
 *
 * Technical Notes:
 * - This is a client component ("use client") due to LiveKit's browser APIs
 * - Room name and user name are currently hardcoded via LIVEKIT_DEFAULTS
 * - The interface uses full viewport height (100dvh) for immersive experience
 */

"use client";

import {
  ControlBar,
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  useTracks,
  RoomContext,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import "@livekit/components-styles";
import { useRoom } from "@/hooks/useRoom";
import { LIVEKIT_DEFAULTS } from "@/lib/constants";

/**
 * Call Page Component
 *
 * Main entry point for the interview call interface. Manages token retrieval,
 * room connection, and renders the LiveKit video conference UI.
 */
export default function Page() {
  const room = LIVEKIT_DEFAULTS.ROOM_NAME;
  const name = LIVEKIT_DEFAULTS.USER_NAME;
  const { token, roomInstance } = useRoom({ room, name });

  if (token === "") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground flex items-center gap-2">
          <div className="animate-pulse">Securely connecting...</div>
        </div>
      </div>
    );
  }

  return (
    <RoomContext.Provider value={roomInstance}>
      <div data-lk-theme="default" style={{ height: "100dvh" }} className="bg-background">
        <MyVideoConference />
        <RoomAudioRenderer />
        <ControlBar />
      </div>
    </RoomContext.Provider>
  );
}

/**
 * MyVideoConference Component
 *
 * Renders the video conference grid displaying all participant video/audio tracks.
 *
 * Behavior:
 * - Subscribes to camera and screen share tracks from all participants
 * - Displays placeholder tiles for expected camera feeds
 * - Uses GridLayout to automatically arrange participant tiles
 * - Reserves space at bottom for control bar (via height calculation)
 *
 * Track Configuration:
 * - Camera tracks: Shows placeholders even when camera is off
 * - Screen share tracks: Only shown when actively sharing
 * - onlySubscribed: false means we track all participants, not just subscribed ones
 */
function MyVideoConference() {
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false },
  );
  return (
    <GridLayout
      tracks={tracks}
      style={{ height: "calc(100vh - var(--lk-control-bar-height))" }}
    >
      <ParticipantTile />
    </GridLayout>
  );
}
