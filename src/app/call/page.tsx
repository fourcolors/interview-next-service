/**
 * LiveKit interview room page. Displays a loading state while connecting,
 * then renders the video conference interface with AI agent.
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

export default function Page() {
  const room = LIVEKIT_DEFAULTS.ROOM_NAME;
  const name = LIVEKIT_DEFAULTS.USER_NAME;
  const { token, roomInstance } = useRoom({ room, name });

  if (token === "") {
    return (
      <div className="min-h-screen bg-background relative flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl animate-pulse delay-700" />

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
