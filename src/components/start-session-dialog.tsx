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
import { PlayCircle, Phone, Briefcase, GraduationCap, Globe } from "lucide-react";

const interviewTypes = [
  { value: "job", label: "Job Interview", price: "₵1.50/min", icon: <Briefcase className="h-4 w-4" /> },
  { value: "visa", label: "Visa Interview (Expert)", price: "₵2.50/min", icon: <Globe className="h-4 w-4" /> },
  { value: "school", label: "School Admission", price: "₵1.50/min", icon: <GraduationCap className="h-4 w-4" /> },
];

export function StartSessionDialog() {
  const [selectedType, setSelectedType] = useState(interviewTypes[0].value);
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const selectedInterview = interviewTypes.find(t => t.value === selectedType);

  const handleNext = () => setStep(2);
  
  const handleBack = () => setStep(1);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setTimeout(() => setStep(1), 300); // Reset on close
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <PlayCircle className="mr-2 h-4 w-4" />
          Start New Session
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {step === 1 && (
          <>
            <DialogHeader>
              <DialogTitle>Start a New Session</DialogTitle>
              <DialogDescription>
                Choose your interview type to begin. You will be billed per minute from your credit balance.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Select onValueChange={setSelectedType} defaultValue={selectedType}>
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
            </div>
            <DialogFooter>
              <Button onClick={handleNext}>Next</Button>
            </DialogFooter>
          </>
        )}
        {step === 2 && (
          <>
            <DialogHeader>
              <DialogTitle>Ready to Start?</DialogTitle>
              <DialogDescription>
                Call the number below to start your "{selectedInterview?.label}" session.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 text-center">
              <p className="text-muted-foreground">VAPI Call Number:</p>
              <div className="flex items-center justify-center gap-2 text-3xl font-bold my-4 p-4 bg-primary/10 text-primary rounded-lg">
                <Phone className="h-8 w-8" />
                <span>+1 (555) 123-4567</span>
              </div>
              <p className="text-xs text-muted-foreground">Your session will begin automatically. Good luck!</p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleBack}>Back</Button>
              <Button onClick={() => handleOpenChange(false)}>Done</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
