"use client";

import { useState } from "react";
import { Send, ArrowLeft, Phone, MoreVertical } from "lucide-react";
import { cn, timeAgo } from "@/lib/utils";
import { sampleConversations, sampleMessages } from "@/lib/sample-data";

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<
    string | null
  >(null);
  const [messageInput, setMessageInput] = useState("");

  const activeConversation = sampleConversations.find(
    (c) => c.id === selectedConversation
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-[calc(100vh-8rem)] overflow-hidden rounded-2xl border bg-white shadow-sm my-6">
        {/* Conversation List */}
        <div
          className={cn(
            "w-full flex-shrink-0 border-r md:w-80 lg:w-96",
            selectedConversation ? "hidden md:block" : "block"
          )}
        >
          <div className="flex h-16 items-center border-b px-5">
            <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
          </div>
          <div className="overflow-y-auto">
            {sampleConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={cn(
                  "flex w-full gap-3 border-b px-5 py-4 text-left transition-colors hover:bg-gray-50",
                  selectedConversation === conv.id && "bg-primary-50"
                )}
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                  {conv.participant.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900 truncate">
                      {conv.participant.name}
                    </span>
                    <span className="ml-2 flex-shrink-0 text-xs text-gray-400">
                      {timeAgo(conv.timestamp)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500 truncate">
                    {conv.listingTitle}
                  </p>
                  <p className="mt-1 text-sm text-gray-600 truncate">
                    {conv.lastMessage}
                  </p>
                </div>
                {conv.unread > 0 && (
                  <div className="flex-shrink-0 self-center">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">
                      {conv.unread}
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div
          className={cn(
            "flex flex-1 flex-col",
            !selectedConversation ? "hidden md:flex" : "flex"
          )}
        >
          {selectedConversation && activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="flex h-16 items-center justify-between border-b px-5">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="rounded-lg p-1 hover:bg-gray-100 md:hidden"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                    {activeConversation.participant.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {activeConversation.participant.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {activeConversation.listingTitle}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                    <Phone className="h-4 w-4" />
                  </button>
                  <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5">
                <div className="space-y-4">
                  {sampleMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex",
                        msg.senderId === "me" ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[75%] rounded-2xl px-4 py-2.5",
                          msg.senderId === "me"
                            ? "bg-primary-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        )}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p
                          className={cn(
                            "mt-1 text-[10px]",
                            msg.senderId === "me"
                              ? "text-primary-200"
                              : "text-gray-400"
                          )}
                        >
                          {timeAgo(msg.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Écrire un message..."
                    className="h-11 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && messageInput.trim()) {
                        setMessageInput("");
                      }
                    }}
                  />
                  <button
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700"
                    onClick={() => {
                      if (messageInput.trim()) {
                        setMessageInput("");
                      }
                    }}
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                <Send className="h-7 w-7 text-gray-400" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Vos messages
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Sélectionnez une conversation pour commencer
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
