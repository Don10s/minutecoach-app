"use client";

import { useState } from "react";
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
import { PlayCircle, Phone, Briefcase, GraduationCap, Globe, Mic, Square } from "lucide-react";
import useVapi from "@/hooks/use-vapi";

const interviewTypes = [
  { value: "job", label: "Job Interview", price: "₵1.50/min", icon: <Briefcase className="h-4 w-4" />, assistant: 'a2e15c05-74d5-494f-8979-a0b068019eec' },
  { value: "visa", label: "Visa Interview (Expert)", price: "₵2.50/min", icon: <Globe className="h-4 w-4" />, assistant: 'a2e15c05-74d5-494f-8979-a0b068019eec' },
  { value: "school", label: "School Admission", price: "₵1.50/min", icon: <GraduationCap className="h-4 w-4" />, assistant: 'a2e15c05-74d5-494f-8979-a0b068019eec' },
];

export function StartSessionDialog() {
  const [selectedType, setSelectedType] = useState(interviewTypes[0].value);
  const [isOpen, setIsOpen] = useState(false);
  const selectedInterview = interviewTypes.find(t => t.value === selectedType);
  
  const { isCalling, isConnecting, isSpeechActive, toggleCall } = useVapi({
    publicKey: process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY!,
    assistant: selectedInterview?.assistant
  });

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (isCalling) {
      toggleCall();
    }
  };

  const buttonText = isConnecting ? "Connecting..." : isCalling ? "End Session" : "Start Session";
  const buttonIcon = isCalling ? <Square className="mr-2 h-4 w-4" /> : <Mic className="mr-2 h-4 w-4" />;

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <PlayCircle className="mr-2 h-4 w-4" />
          Start New Session
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Start a New Session</DialogTitle>
          <DialogDescription>
            Choose your interview type to begin. You will be billed per minute from your credit balance.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Select onValueChange={setSelectedType} defaultValue={selectedType} disabled={isCalling || isConnecting}>
            <SelectTrigger>
              <SelectValue placeholder="Select interview type" />
            </SelectTrigger>
            <SelectContent>
              {interviewTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  <div className="flex items-center gap-2">
                    {type.icon}
                    <span>{type.label} - <strong>{type.price}</strong></span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="text-sm text-muted-foreground p-2 bg-secondary rounded-md">
            You have <strong>45 credits</strong> remaining.
          </div>
          {isCalling && (
            <div className="flex items-center justify-center gap-2 p-4 bg-primary/10 rounded-lg text-primary">
                <Mic className={`h-6 w-6 transition-colors ${isSpeechActive ? 'text-destructive' : ''}`} />
                <p className="font-medium">{isSpeechActive ? "Speaking..." : "Listening..."}</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={toggleCall} disabled={isConnecting} className="w-full">
            {buttonIcon}
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
