/**
 * useRoom Hook
 *
 * Manages the complete lifecycle of a LiveKit room connection for real-time audio/video
 * communication with AI agents. This hook handles token acquisition, room creation,
 * connection establishment, and cleanup.
 *
 * LiveKit Integration:
 * - Connects to LiveKit server using credentials from environment variables
 * - Fetches JWT access token from /api/token endpoint
 * - Creates and manages a persistent Room instance with optimized settings
 * - Handles automatic disconnection on component unmount
 *
 * State Management:
 * - Room instance is initialized once and persisted across renders
 * - Token state updates after successful connection
 * - Connection lifecycle tied to effect cleanup
 *
 * Key Lifecycle Events:
 * 1. Component mount → Room instance created with adaptive streaming
 * 2. Effect runs → Fetch token from API
 * 3. Token received → Connect to LiveKit server
 * 4. Component unmount → Disconnect from room and cleanup
 *
 * Configuration:
 * - adaptiveStream: Optimizes video quality per participant's screen
 * - dynacast: Enables automatic audio/video quality optimization
 */

import { Room } from "livekit-client";
import { useEffect, useState } from "react";
import { publicEnv } from "@/lib/public-env";
import { buildTokenUrl } from "@/lib/urls";

interface UseRoomOptions {
  room: string;
  name: string;
}

interface UseRoomReturn {
  token: string;
  roomInstance: Room;
}

/**
 * Custom hook for managing LiveKit room connections.
 *
 * @param options - Configuration for the room connection
 * @param options.room - Room name/identifier
 * @param options.name - Participant name for the connection
 *
 * @returns Object containing the access token and room instance
 * @returns token - JWT access token for the LiveKit connection (empty until connected)
 * @returns roomInstance - LiveKit Room instance for managing the connection
 *
 * @example
 * ```tsx
 * function InterviewCall() {
 *   const { token, roomInstance } = useRoom({
 *     room: "interview-123",
 *     name: "interviewer"
 *   });
 *
 *   return <LiveKitRoom token={token} room={roomInstance} />;
 * }
 * ```
 */
export function useRoom({ room, name }: UseRoomOptions): UseRoomReturn {
  const [token, setToken] = useState("");

  /**
   * Room instance initialization
   *
   * Created once on mount using lazy initialization to avoid recreating on re-renders.
   * Configured with LiveKit optimizations for real-time communication:
   * - adaptiveStream: Adjusts video quality based on network conditions
   * - dynacast: Dynamically enables/disables tracks based on subscriber needs
   */
  const [roomInstance] = useState(
    () =>
      new Room({
        adaptiveStream: true,
        dynacast: true,
      }),
  );

  /**
   * Connection lifecycle effect
   *
   * Handles the async flow of:
   * 1. Fetching JWT access token from /api/token
   * 2. Connecting to LiveKit server with token
   * 3. Updating token state for consumer components
   * 4. Cleanup on unmount (disconnect from room)
   *
   * The `mounted` flag prevents state updates after component unmount,
   * avoiding React state update warnings on unmounted components.
   */
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const resp = await fetch(buildTokenUrl(room, name));
        const data = await resp.json();

        if (!mounted) return;

        if (data.token) {
          await roomInstance.connect(
            publicEnv.NEXT_PUBLIC_LIVEKIT_URL,
            data.token,
          );
          setToken(data.token);
        }
      } catch (e) {
        console.error(e);
      }
    })();

    return () => {
      mounted = false;
      roomInstance.disconnect();
    };
  }, [roomInstance, room, name]);

  return { token, roomInstance };
}
