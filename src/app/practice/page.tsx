import { AppShell } from "@/components/app-shell";
import { WeakAnswerGenerator } from "@/components/practice/weak-answer-generator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PracticePage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Practice Common Pitfalls</CardTitle>
            <CardDescription>
              Enter an interview question to see common weak answers. This helps you understand what to avoid and how to formulate stronger responses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <WeakAnswerGenerator />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
