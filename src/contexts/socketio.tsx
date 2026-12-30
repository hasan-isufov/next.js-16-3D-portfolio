"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import type { Socket } from "socket.io-client";
import { generateRandomCursor } from "../lib/generate-random-cursor";

export type User = {
  socketId: string;
  name: string;
  color: string;
  pos: {
    x: number;
    y: number;
  };
  location: string;
  flag: string;
};

export type Message = {
  socketId: string;
  content: string;
  time: Date;
  username: string;
};

export type UserMap = Map<string, User>;

type SocketContextType = {
  socket: Socket | null;
  users: UserMap;
  setUsers: Dispatch<SetStateAction<UserMap>>;
  msgs: Message[];
  socketEnabled: boolean;
};

const INITIAL_STATE: SocketContextType = {
  socket: null,
  users: new Map(),
  setUsers: () => {},
  msgs: [],
  socketEnabled: false,
};

export const SocketContext = createContext<SocketContextType>(INITIAL_STATE);

const SocketContextProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [users, setUsers] = useState<UserMap>(new Map());
  const [msgs, setMsgs] = useState<Message[]>([]);
  const socketUrl = process.env.NEXT_PUBLIC_WS_URL;
  const socketEnabled = Boolean(socketUrl);

  useEffect(() => {
    if (!socketEnabled || !socketUrl) return;

    let cancelled = false;
    let activeSocket: Socket | null = null;

    // Load the realtime client after the initial page has rendered.
    void import("socket.io-client")
      .then(({ io }) => {
        if (cancelled) return;

        let username = generateRandomCursor().name;
        try {
          username = window.localStorage.getItem("username") || username;
        } catch {
          // Continue with a temporary name when storage is unavailable.
        }

        const connection = io(socketUrl, {
          transports: ["websocket", "polling"],
          query: { username },
          autoConnect: true,
        });
        activeSocket = connection;
        setSocket(connection);

        connection.on("msgs-receive-init", (initialMessages: Message[]) => {
          setMsgs(initialMessages);
        });

        connection.on("msg-receive", (message: Message) => {
          setMsgs((previous) => [...previous, message]);
        });

        connection.on("connect_error", (error) => {
          console.error("Socket connection error:", error.message);
        });
      })
      .catch((error: unknown) => {
        console.error("Failed to load realtime features:", error);
      });

    return () => {
      cancelled = true;
      activeSocket?.removeAllListeners();
      activeSocket?.disconnect();
      setSocket(null);
    };
  }, [socketEnabled, socketUrl]);

  return (
    <SocketContext.Provider
      value={{ socket, users, setUsers, msgs, socketEnabled }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContextProvider;
