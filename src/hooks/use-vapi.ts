
"use client";

import Vapi from "@vapi-ai/web";
import { useState, useEffect } from "react";

// Define message types for Vapi events
interface TranscriptMessage {
  type: "transcript";
  transcriptType: "partial" | "final";
  transcript: string;
  role: "user" | "bot";
}

export interface Message {
  role: "user" | "bot" | "system";
  text: string;
  timestamp: Date;
  feedback?: string;
}

const useVapi = ({ publicKey, assistant }: { publicKey: string, assistant?: string }) => {
  const [vapi, setVapi] = useState<any>(null);
  const [isCalling, setIsCalling] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeechActive, setIsSpeechActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const vapiInstance = new Vapi(publicKey);
    setVapi(vapiInstance);

    vapiInstance.on("call-start", () => {
      setIsConnecting(false);
      setIsCalling(true);
      setMessages([]);
    });

    vapiInstance.on("call-end", () => {
      setIsCalling(false);
      setIsConnecting(false);
    });
    
    vapiInstance.on('speech-start', () => setIsSpeechActive(true));
    vapiInstance.on('speech-end', () => setIsSpeechActive(false));
    
    vapiInstance.on('message', (message: TranscriptMessage) => {
      if (message.type === 'transcript') {
        const lastMessage = messages[messages.length - 1];
        if (message.transcriptType === 'partial') {
          // If the last message was from the same role and also partial, update it.
          // Otherwise, create a new message.
          if (lastMessage?.role === message.role && !lastMessage.text.endsWith('.')) {
             setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].text = message.transcript;
                return newMessages;
             });
          } else {
            setMessages(prev => [...prev, { role: message.role, text: message.transcript, timestamp: new Date() }]);
          }
        } else if (message.transcriptType === 'final') {
           setMessages(prev => {
              const newMessages = [...prev];
              // Find the last partial message from this user and finalize it.
              const lastPartialIndex = newMessages.map(m => m.role).lastIndexOf(message.role);
              if (lastPartialIndex !== -1 && !newMessages[lastPartialIndex].text.endsWith('.')) {
                  newMessages[lastPartialIndex].text = message.transcript + '.';
              } else {
                  // If no partial message to update, add a new final message.
                  newMessages.push({ role: message.role, text: message.transcript + '.', timestamp: new Date() });
              }
              return newMessages;
           });
        }
      }
    });

    return () => {
      vapiInstance.stop();
    };
  }, [publicKey, messages]); // Add messages to dependency array to have the latest state in the event handler

  const toggleCall = () => {
    if (isCalling) {
      vapi?.stop();
    } else {
      setIsConnecting(true);
      vapi?.start(assistant);
    }
  };
  
  const addFeedbackToLastMessage = (feedback: string) => {
    setMessages(prev => {
        const newMessages = [...prev];
        const lastUserMessageIndex = newMessages.map(m => m.role).lastIndexOf('user');
        if (lastUserMessageIndex !== -1) {
            newMessages[lastUserMessageIndex].feedback = feedback;
        }
        return newMessages;
    });
  };

  return { vapi, isCalling, isConnecting, isSpeechActive, toggleCall, messages, addFeedbackToLastMessage };
};

export default useVapi;
