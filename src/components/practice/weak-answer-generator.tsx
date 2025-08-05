"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Loader2, ThumbsDown } from "lucide-react";
import { generateWeakAnswers } from "@/app/practice/actions";

export function WeakAnswerGenerator() {
  const [question, setQuestion] = useState("Tell me about a time you failed.");
  const [weakAnswers, setWeakAnswers] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question) return;

    setIsLoading(true);
    setWeakAnswers([]);
    setError(null);
    try {
      const result = await generateWeakAnswers({ question });
      setWeakAnswers(result.weakAnswers);
    } catch (err) {
      setError("Failed to generate answers. Please try again.");
      console.error("Error generating weak answers:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter an interview question..."
          className="flex-grow"
        />
        <Button type="submit" disabled={isLoading || !question}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Lightbulb className="mr-2 h-4 w-4" />
          )}
          Generate
        </Button>
      </form>
      
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Generating...</h3>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-start gap-4 p-4 border rounded-lg animate-pulse">
              <div className="p-2 bg-muted rounded-full">
                <ThumbsDown className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="space-y-2 flex-1">
                 <div className="h-4 bg-muted rounded w-3/4"></div>
                 <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && weakAnswers.length > 0 && (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold">Common Weak Answers to Avoid</h3>
            {weakAnswers.map((answer, index) => (
            <Alert key={index} className="bg-destructive/5 border-destructive/20">
              <ThumbsDown className="h-4 w-4 text-destructive" />
              <AlertTitle className="text-destructive">Weak Answer Example #{index + 1}</AlertTitle>
              <AlertDescription>{answer}</AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {!isLoading && !error && weakAnswers.length === 0 && (
         <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Generated answers will appear here.</p>
        </div>
      )}
    </div>
  );
}
