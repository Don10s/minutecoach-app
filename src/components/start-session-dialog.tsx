
"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlayCircle, Mic, Square, Briefcase, GraduationCap, Globe, Star, Bot, User, Loader2 } from "lucide-react";
import useVapi, { Message } from "@/hooks/use-vapi";
import { getRealTimeFeedback } from "@/app/session/actions";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";

type InterviewType = {
    id: string;
    label: string;
    price: string;
    assistantId: string;
};

const iconMap = {
    job: <Briefcase className="h-4 w-4" />,
    visa: <Globe className="h-4 w-4" />,
    school: <GraduationCap className="h-4 w-4" />,
}

const welcomeMessage: Message = {
    role: 'system',
    text: "Hello! I'm CLIFFORD, your AI interview coach. When you're ready, I'll start with the first question.",
    timestamp: new Date(),
};

export function StartSessionDialog() {
  const [interviewTypes, setInterviewTypes] = useState<InterviewType[]>([]);
  const [selectedType, setSelectedType] = useState<string | undefined>();
  const [isOpen, setIsOpen] = useState(false);
  const [isFetchingFeedback, setIsFetchingFeedback] = useState(false);
  
  const selectedInterview = interviewTypes.find(t => t.id === selectedType);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  const { isCalling, isConnecting, isSpeechActive, isBotSpeaking, toggleCall, messages, addFeedbackToLastMessage, setMessages } = useVapi({
    publicKey: "ddab6c63-7b32-41b8-96fb-1d1fd8b340e8",
    assistant: selectedInterview?.assistantId
  });
  
  useEffect(() => {
    const fetchPricing = async () => {
        const pricingDocRef = doc(db, "settings", "interviewPricing");
        const pricingDoc = await getDoc(pricingDocRef);
        if (pricingDoc.exists()) {
            const types = pricingDoc.data().types as InterviewType[];
            setInterviewTypes(types);
            if (types.length > 0) {
                setSelectedType(types[0].id);
            }
        }
    };
    fetchPricing();
  }, []);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'user' && lastMessage.text.endsWith('.') && !lastMessage.feedback) {
      const fetchFeedback = async () => {
        setIsFetchingFeedback(true);
        try {
          const transcript = messages.map(m => `${m.role}: ${m.text}`).join('\n');
          const result = await getRealTimeFeedback({ 
            response: lastMessage.text,
            interviewType: selectedInterview?.label ?? 'interview',
            transcript: transcript
          });
          addFeedbackToLastMessage(result.feedback);
        } catch (error) {
          console.error("Failed to get feedback", error);
        } finally {
            setIsFetchingFeedback(false);
        }
      };
      fetchFeedback();
    }
  }, [messages, selectedInterview, addFeedbackToLastMessage]);

  useEffect(() => {
    // Scroll to bottom when new messages appear
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleToggleCall = () => {
    if (!isCalling) {
      setMessages([welcomeMessage]);
    }
    toggleCall();
  };


  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (isCalling && !open) {
      toggleCall();
    }
  };

  const buttonText = isConnecting ? "Connecting..." : isCalling ? "End Session" : "Start Session";
  const buttonIcon = isCalling ? <Square className="mr-2 h-4 w-4" /> : <Mic className="mr-2 h-4 w-4" />;

  const renderMessage = (msg: Message, index: number) => (
    <div key={index} className={cn("flex items-start gap-3", msg.role === 'user' ? 'justify-end' : '')}>
      {msg.role !== 'user' && (
        <Avatar className="h-8 w-8 bg-primary text-primary-foreground relative">
            <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="robot avatar" />
            <AvatarFallback><Bot size={18} /></AvatarFallback>
            {isBotSpeaking && messages[messages.length -1].role === 'bot' && (
                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
            )}
        </Avatar>
      )}
      <div className={cn("max-w-[75%]", msg.role === 'system' ? 'w-full' : '')}>
        {msg.role !== 'user' && <p className="font-semibold text-sm mb-1">{msg.role === 'bot' ? 'CLIFFORD' : ''}</p>}
        <div className={cn("rounded-lg p-3 text-sm", 
            msg.role === 'bot' ? 'bg-muted' : '',
            msg.role === 'user' ? 'bg-primary text-primary-foreground' : '',
            msg.role === 'system' ? 'bg-secondary border' : ''
        )}>
            <p>{msg.text}</p>
            {msg.role === 'user' && msg.feedback && (
            <div className="mt-2 p-2 bg-background/20 rounded-lg">
                <p className="font-bold flex items-center gap-1.5 text-xs"><Star className="h-3 w-3 text-yellow-300"/> Feedback</p>
                <p className="text-xs mt-1">{msg.feedback}</p>
            </div>
            )}
            {msg.role === 'user' && isFetchingFeedback && !msg.feedback && messages.length - 1 === index && (
                <div className="flex items-center gap-2 mt-2 text-xs text-background/80">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Getting feedback...</span>
                </div>
            )}
        </div>
      </div>
       {msg.role === 'user' && (
        <Avatar className="h-8 w-8 bg-secondary text-secondary-foreground">
          <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="person avatar" />
          <AvatarFallback><User size={18} /></AvatarFallback>
           {isSpeechActive && (
             <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
           )}
        </Avatar>
      )}
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <PlayCircle className="mr-2 h-4 w-4" />
          Start New Session
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isCalling ? "Session in Progress" : "Start a New Session"}
          </DialogTitle>
          {!isCalling && <DialogDescription>
            Choose your interview type to begin. You will be billed per minute from your credit balance.
          </DialogDescription>}
        </DialogHeader>
        
        {!isCalling ? (
          <div className="grid gap-4 py-4">
            <Select onValueChange={setSelectedType} value={selectedType} disabled={isCalling || isConnecting || interviewTypes.length === 0}>
              <SelectTrigger>
                <SelectValue placeholder="Select interview type" />
              </SelectTrigger>
              <SelectContent>
                {interviewTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    <div className="flex items-center gap-2">
                      {iconMap[type.id as keyof typeof iconMap]}
                      <span>{type.label} - <strong>{type.price}</strong></span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground p-2 bg-secondary rounded-md">
              You have <strong>45 credits</strong> remaining.
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 p-3 bg-primary/10 rounded-lg text-primary">
                <Mic className={cn('h-5 w-5 transition-colors', isSpeechActive ? 'text-destructive animate-pulse' : '', isBotSpeaking ? 'text-blue-500 animate-pulse' : '')} />

                <p className="font-medium text-sm">{isBotSpeaking ? "Clifford is speaking..." : isSpeechActive ? "You are speaking..." : "Listening..."}</p>
            </div>
             <ScrollArea className="h-72 w-full p-4 border rounded-lg" ref={scrollAreaRef}>
                 <div className="space-y-4">
                    {messages.map(renderMessage)}
                 </div>
             </ScrollArea>
          </div>
        )}
        
        <DialogFooter>
          <Button onClick={handleToggleCall} disabled={isConnecting || !selectedType} className="w-full">
            {buttonIcon}
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
