/**
 * Manages LiveKit room connection lifecycle: token fetching, connection,
 * and cleanup. Room instance is created with adaptive streaming and dynacast
 * optimizations.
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
export function useRoom({ room, name }: UseRoomOptions): UseRoomReturn {
  const [token, setToken] = useState("");
  const [roomInstance] = useState(
    () =>
      new Room({
        adaptiveStream: true,
        dynacast: true,
      }),
  );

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
