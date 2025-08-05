
"use client";

import Vapi from "@vapi-ai/web";
import { useState, useEffect } from "react";

const useVapi = ({ publicKey, assistant }: { publicKey: string, assistant?: string }) => {
  const [vapi, setVapi] = useState<any>(null);
  const [isCalling, setIsCalling] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeechActive, setIsSpeechActive] = useState(false);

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

  return { vapi, isCalling, isConnecting, isSpeechActive, toggleCall };
};

export default useVapi;
