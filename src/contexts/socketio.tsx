"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useMemo,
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
  const socketEnabled = Boolean(process.env.NEXT_PUBLIC_WS_URL);

  useEffect(() => {
    if (!socketEnabled) return;

    let active = true;
    let instance: Socket | null = null;

    import("socket.io-client").then(({ io }) => {
      if (!active) return;

      const username =
        localStorage.getItem("username") || generateRandomCursor().name;

      const s = io(process.env.NEXT_PUBLIC_WS_URL!, {
        transports: ["websocket", "polling"],
        query: { username },
        autoConnect: true,
      });

      instance = s;
      setSocket(s);

      s.on("msgs-receive-init", (msgs: Message[]) => {
        setMsgs(msgs);
      });

      s.on("msg-receive", (msg: Message) => {
        setMsgs((prev) => [...prev, msg]);
      });

      s.on("connect_error", (err) => {
        console.error("Socket connection error:", err.message);
      });
    });

    return () => {
      active = false;
      if (instance) {
        instance.disconnect();
      }
      setSocket(null);
    };
  }, [socketEnabled]);

  const value = useMemo(
    () => ({ socket, users, setUsers, msgs, socketEnabled }),
    [socket, users, msgs, socketEnabled]
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export default SocketContextProvider;
