/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Account from "./Account";
import { ChevronDown, Ellipsis, Paperclip, Search, Send } from "lucide-react";

interface User {
  id: number;
  name: string;
  msg: string;
  time: string;
  avatar: string;
  online?: boolean;
}

interface Message {
  text: string;
  time: string;
  type: "text" | "image" | "file";
  date: string;
}

const initialPeople: User[] = [
  {
    id: 1,
    name: "Jane Cooper",
    msg: "Yeah sure, tell me zafor",
    time: "just now",
    avatar: "/images/download.jpeg",
    online: true,
  },
  {
    id: 2,
    name: "Jenny Wilson",
    msg: "Thank you so much, sir",
    time: "2 d",
    avatar: "/images/download.jpeg",
    online: true,
  },
  {
    id: 3,
    name: "Jane Cooper",
    msg: "Yeah sure, tell me zafor",
    time: "1 m",
    avatar: "/images/download.jpeg",
    online: false,
  },
  {
    id: 4,
    name: "Jenny Wilson",
    msg: "Thank you so much, sir",
    time: "2 d",
    avatar: "/images/download.jpeg",
    online: false,
  },
  {
    id: 5,
    name: "Jane Cooper",
    msg: "Yeah sure, tell me zafor",
    time: "6 m",
    avatar: "/images/download.jpeg",
    online: true,
  },
  {
    id: 6,
    name: "Jenny Wilson",
    msg: "Thank you so much, sir",
    time: "2 d",
    avatar: "/images/download.jpeg",
    online: false,
  },
  {
    id: 7,
    name: "Jane Cooper",
    msg: "Yeah sure, tell me zafor",
    time: "5 y",
    avatar: "/images/download.jpeg",
    online: true,
  },
  {
    id: 8,
    name: "Jenny Wilson",
    msg: "Thank you so much, sir",
    time: "2 d",
    avatar: "/images/download.jpeg",
    online: false,
  },
];


export default function ChatScreenshotReplica() {
  const location = useLocation();
  const { state } = location as any;

  const [people, setPeople] = useState<User[]>(initialPeople);
  const [selectedUser, setSelectedUser] = useState<User>(people[0]);
  const [messages, setMessages] = useState<Record<number, Message[]>>({});
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (state?.user) {
      const exists = people.find((p) => p.name === state.user.name);
      if (exists) setSelectedUser(exists);
      else {
        const newUser = {
          id: Date.now(),
          name: state.user.name,
          msg: "",
          time: "now",
          avatar: state.user.image || "/images/download.jpeg",
        };
        setPeople([newUser, ...people]);
        setSelectedUser(newUser);
      }
    }
  }, [state]);

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === today.toDateString()) return "Today";
    else if (date.toDateString() === yesterday.toDateString())
      return "Yesterday";
    else return date.toLocaleDateString();
  };

  const handleSend = () => {
    if (!input.trim() && !file) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const date = now.toDateString();

    const newMessage: Message = file
      ? file.type.startsWith("image/")
        ? { text: URL.createObjectURL(file), time, type: "image", date }
        : { text: file.name, time, type: "file", date }
      : { text: input, time, type: "text", date };

    setMessages((prev) => ({
      ...prev,
      [selectedUser.id]: [...(prev[selectedUser.id] || []), newMessage],
    }));
    setInput("");
    setFile(null);
  };

  return (
       <div className="min-h-screen w-full bg-white text-gray-800" >
      <div className="mt-44" />
      <Account />

      <div className="mx-auto max-w-[1200px] p-4 sm:p-6 md:p-6 lg:p-8 flex flex-col sm:flex-row gap-4">
        {/* Sidebar */}
        <aside className="w-full sm:w-[250px] md:w-[300px] border rounded-xl overflow-hidden">
          <div className="p-4">
            {/* العنوان + زر الكاتيجوري */}
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold">Messages</h2>
              <button className="flex items-center gap-1 text-sm border rounded px-3 p-2 font-semibold text-[#3B99CC] bg-[#3B99CC1F]">
                Categories
                <ChevronDown />
              </button>
            </div>

            {/* مربع البحث */}
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1D2026] w-5 h-5" />
              <input
                type="text"
                placeholder="Search"
                className="w-full border border-gray-200 placeholder:text-lg rounded-md pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div className="divide-y divide-gray-200 max-h-[500px] overflow-y-auto">
            {people.map((p) => (
              <div
                key={p.id}
                className={`px-4 py-2 cursor-pointer hover:bg-white flex justify-between items-center ${
                  selectedUser.id === p.id ? "bg-white" : ""
                }`}
                onClick={() => setSelectedUser(p)}
              >
                {/* الصورة + الاسم + الرسالة */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={p.avatar}
                      alt=""
                      className="w-8 h-8 rounded-full"
                    />
                    {p.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#23BD33] border-2 border-white rounded-full"></span>
                    )}
                  </div>

                  <div className="truncate">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-gray-400 truncate">{p.msg}</p>
                  </div>
                </div>

                {/* الوقت + نقطة أونلاين */}
                <div className="flex flex-col items-end ml-2">
                  <span className="text-xs text-gray-400 whitespace-nowrap">
                    {p.time}
                  </span>
                  {p.online && (
                    <span className="w-2 h-2 bg-[#3B99CC] rounded-full mt-3"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Chat Area */}
        <section className="flex-1 flex flex-col bg-white border border-gray-200 rounded-xl">

<div className="border-b p-4 flex justify-between items-center">
  {/* ✅ شمال */}
  <div className="flex items-center gap-3">
    <div className="relative">
      <img
        src={selectedUser.avatar}
        alt={selectedUser.name}
        className="w-10 h-10 rounded-full"
      />
      <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#23BD33] border-2 border-white rounded-full"></span>
    </div>
    <div>
      <h3 className="font-semibold text-[#1D2026]">{selectedUser.name}</h3>
      <p className="text-xs text-[#4E5566]">Active Now</p>
    </div>
  </div>

  {/* ✅ يمين */}
  <div className="bg-[#F5F7FA] p-2">
  <Ellipsis className="w-5 h-5 text-[#1D2026] cursor-pointer" />
  </div>
</div>


          <div className="flex-1 h-[500px] overflow-y-auto p-4 space-y-4">
            {(() => {
              const userMessages = messages[selectedUser.id] || [];
              let lastDate = "";
              return userMessages.map((msg, i) => {
                const msgDateLabel = formatDate(new Date(msg.date));
                const showDateSeparator = msgDateLabel !== lastDate;
                lastDate = msgDateLabel;

                const isUser = i % 2 !== 0;

                return (
                  <React.Fragment key={i}>
                    {showDateSeparator && (
                      <div className="flex justify-center my-4">
                        <span className="text-center my-2 font-inter font-medium text-[14px] leading-[20px] tracking-tightest text-[#4E5566] bg-[#3B99CC1F] px-3 py-2 rounded">
                          {msgDateLabel}
                        </span>
                      </div>
                    )}

                    <div
                      className={`flex items-start gap-2 ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isUser && (
                        <img
                          src={selectedUser.avatar}
                          alt={selectedUser.name}
                          className="w-8 h-8 rounded-full"
                        />
                      )}

                      <div>
                        <span className="text-[10px] text-gray-500 block mb-1">
                          {msg.time}
                        </span>

                        <div
                          className={`relative max-w-xs p-2 rounded-md break-words ${
                            isUser
                              ? "bg-[#3B99CC] text-white"
                              : "bg-[#3B99CC1F] text-[#1D2026]"
                          }`}
                        >
                          {msg.type === "text" ? (
                            <p>{msg.text}</p>
                          ) : msg.type === "image" ? (
                            <img
                              src={msg.text}
                              alt="sent"
                              className="rounded-md max-h-40"
                            />
                          ) : (
                            <a
                              href={msg.text}
                              download
                              className="text-blue-600 underline"
                            >
                              {msg.text}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                );
              });
            })()}
          </div>

          {/* Input */}

          {/* ✅ معاينة الملف اللي اتختار */}
{file && (
  <div className="flex items-center gap-2 mt-2 ml-2 text-sm text-gray-600">
    {file.type.startsWith("image/") ? (
      <img
        src={URL.createObjectURL(file)}
        alt="preview"
        className="w-12 h-12 object-cover rounded-md border"
      />
    ) : (
      <div className="flex items-center gap-1 px-2 py-1 border rounded-md bg-gray-50">
        <Paperclip className="w-4 h-4 text-gray-500" />
        <span className="truncate max-w-[150px]">{file.name}</span>
      </div>
    )}
  </div>
)}

          <div className="border-t p-2 sm:p-4 flex items-center gap-2">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
              id="upload"
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
            />
            <label
              htmlFor="upload"
              className="cursor-pointer px-3 py-2  rounded-md text-sm "
            >
              <Paperclip strokeWidth={1.25} />
            </label>
            <div className="relative flex-1">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="w-full px-3 py-2 pr-10 text-sm border-2 border-gray-300 rounded-md"
              />
              <Send
                size={40}
                strokeWidth={3}
                onClick={handleSend}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3B99CC] border-l cursor-pointer w-5 h-5"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
