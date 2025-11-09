/**
 * Call Page - LiveKit Interview Room
 *
 * This page creates and manages a LiveKit video/audio room where interviewees connect
 * to participate in an AI-conducted interview. The AI agent fetches prompts from the
 * questionnaire-prompt-builder API and conducts the interview via audio.
 *
 * User Experience Flow:
 * 1. User lands on /call page with modern glassmorphic loading state
 * 2. Token is fetched from /api/token endpoint
 * 3. LiveKit room connection is established
 * 4. Video conference interface is displayed with participant tiles
 * 5. User can interact with audio/video controls via the control bar
 * 6. AI agent joins the room and conducts the interview based on saved prompts
 *
 * Design Features:
 * - Glassmorphic loading screen with animated gradient orbs
 * - Bouncing dot animation during connection
 * - Gradient text treatment matching app-wide design system
 * - Seamless transition to LiveKit video interface
 *
 * State Management:
 * - useRoom hook manages token fetching and room connection lifecycle
 * - RoomContext provides room instance to all LiveKit components
 * - Component displays polished loading state while token is being retrieved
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
      <div className="min-h-screen bg-background relative flex items-center justify-center px-4 overflow-hidden">
        {/* Subtle animated gradient orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl animate-pulse delay-700" />

        {/* Loading card */}
        <div className="relative z-10 max-w-md w-full">
          <div className="backdrop-blur-xl bg-white/40 dark:bg-black/40 rounded-3xl border border-white/60 dark:border-white/10 p-8 text-center space-y-4">
            <div className="space-y-2">
              <div className="text-2xl font-semibold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 dark:from-white dark:via-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                Preparing Your Interview
              </div>
              <p className="text-muted-foreground">
                Securely connecting to the interview room...
              </p>
            </div>
            <div className="flex justify-center gap-1 pt-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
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
