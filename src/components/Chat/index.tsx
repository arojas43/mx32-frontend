"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MessageSquare, X } from "lucide-react";

const DeepChat = dynamic(
  () => import("deep-chat-react").then((mod) => mod.DeepChat),
  { ssr: false }
);

const Chat = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-primary to-primary/80 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 transform focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none"
        aria-label="Toggle chat"
      >
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`}>
            {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </div>
      </button>

      {isOpen && (
        <div 
          className={`absolute bottom-20 right-0 w-[calc(100vw-2rem)] h-[70vh] sm:w-96 max-h-[700px] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl flex flex-col border border-dark/10 dark:border-white/10 transition-all duration-500 ease-in-out transform-gpu 
          ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex justify-between items-center p-4 border-b border-dark/10 dark:border-white/10 bg-gradient-to-r from-primary/10 to-transparent rounded-t-3xl">
            <h3 className="text-lg font-medium text-black dark:text-white">Asistente Virtual</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-800 dark:hover:text-white">
              <X size={20} />
            </button>
          </div>
          <div className="flex-grow">
            <DeepChat
              style={{
                borderRadius: "0 0 1.5rem 1.5rem",
                border: "none",
                height: "100%",
                backgroundColor: "transparent",
              }}
              connect={{
                url: "http://192.168.1.23:1234/v1/chat/completions",
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: {
                  model: "barcenas-8b-juridico-mexicano",
                },
              }}
              requestBody={{
                  stream: false,
              }}
              messageStyles={{
                  default: {
                      shared: {
                          bubble: {
                              backgroundColor: "unset",
                              color: "unset"
                          }
                      },
                      user: {
                          bubble: {
                              backgroundColor: "var(--color-primary)",
                              color: "white"
                          }
                      },
                      ai: {
                        bubble: {
                          backgroundColor: "#f0f0f0",
                          color: "black"
                        }
                      }
                  }
              }}
              initialMessages={[
                {
                  role: "ai",
                  text: "Hola, soy un asistente virtual. ¿En qué puedo ayudarte?",
                },
              ]}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
