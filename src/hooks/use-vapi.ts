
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
  const [isBotSpeaking, setIsBotSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const vapiInstance = new Vapi(publicKey);
    setVapi(vapiInstance);

    vapiInstance.on("call-start", () => {
      setIsConnecting(false);
      setIsCalling(true);
    });

    vapiInstance.on("call-end", () => {
      setIsCalling(false);
      setIsConnecting(false);
    });
    
    vapiInstance.on('speech-start', () => setIsSpeechActive(true));
    vapiInstance.on('speech-end', () => setIsSpeechActive(false));
    
    vapiInstance.on('volume-level', (volume) => {
      if (volume > 0.1) {
        setIsBotSpeaking(true);
      } else {
        setIsBotSpeaking(false);
      }
    });
    
    vapiInstance.on('message', (message: TranscriptMessage) => {
      if (message.type === 'transcript') {
        setMessages(prev => {
            let newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];

            if (message.transcriptType === 'partial') {
                if (lastMessage?.role === message.role && !lastMessage.text.endsWith('.')) {
                    lastMessage.text = message.transcript;
                } else {
                    newMessages.push({ role: message.role, text: message.transcript, timestamp: new Date() });
                }
            } else if (message.transcriptType === 'final') {
                const lastPartialIndex = newMessages.map(m => m.role).lastIndexOf(message.role);
                if (lastPartialIndex !== -1 && !newMessages[lastPartialIndex].text.endsWith('.')) {
                    newMessages[lastPartialIndex].text = message.transcript + '.';
                } else {
                    newMessages.push({ role: message.role, text: message.transcript + '.', timestamp: new Date() });
                }
            }
            return newMessages;
        });
      }
    });

    return () => {
      vapiInstance.stop();
    };
  }, [publicKey]);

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

  return { vapi, isCalling, isConnecting, isSpeechActive, isBotSpeaking, toggleCall, messages, setMessages, addFeedbackToLastMessage };
};

export default useVapi;
