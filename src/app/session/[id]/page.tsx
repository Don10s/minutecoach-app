import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, AudioLines, FileText } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const mockSession = {
    id: 1,
    type: "Job Interview",
    date: "July 28, 2024",
    duration: "12:34",
    overallScore: 78,
    feedback: {
        clarity: 85,
        relevance: 90,
        confidence: 60,
    },
    summary: "Good performance overall. Your answers were relevant and clear. However, you used several filler words like 'uhm' and 'like', which slightly impacted your confidence score. Focus on pausing instead of using fillers. Great job on the STAR method for behavioral questions.",
    transcript: [
        { speaker: "AI", text: "Great, thanks for that. My next question is: Can you tell me about a time you had to handle a difficult stakeholder?" },
        { speaker: "User", text: "Uhm, yes, absolutely. So, there was this one time, like, I was on a project, and the marketing lead was... very particular about the campaign creatives. He kept rejecting our designs." },
        { speaker: "AI", text: "Okay, and how did you handle that?" },
        { speaker: "User", text: "Well, I, uh, scheduled a meeting with him to, you know, understand his core concerns. It turned out he was worried about brand consistency. So we developed a mini-style guide for the campaign. He loved it and approved the next batch of creatives." },
    ]
}

function FeedbackItem({ label, score }: { label: string, score: number }) {
    return (
        <div>
            <div className="flex justify-between items-center mb-1">
                <p className="text-sm font-medium">{label}</p>
                <p className="text-sm font-bold text-primary">{score}%</p>
            </div>
            <Progress value={score} className="h-2" />
        </div>
    )
}

export default function SessionReportPage({ params }: { params: { id: string }}) {
    // In a real app, you would fetch session data based on params.id
    const session = mockSession;

    return (
        <AppShell>
            <div className="flex flex-col gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Session Report</h1>
                    <p className="text-muted-foreground">Detailed analysis of your interview on {session.date}</p>
                </div>
                
                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Overall Performance</CardTitle>
                            <CardDescription>{session.type} - {session.duration}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-center gap-4 text-center p-6 bg-secondary rounded-xl">
                                <div>
                                    <p className="text-5xl font-bold text-primary">{session.overallScore}</p>
                                    <p className="text-muted-foreground">Overall Score</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <FeedbackItem label="Clarity" score={session.feedback.clarity} />
                                <FeedbackItem label="Relevance" score={session.feedback.relevance} />
                                <FeedbackItem label="Confidence" score={session.feedback.confidence} />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">AI Coach Summary</h3>
                                <p className="text-sm text-foreground bg-secondary p-4 rounded-lg">{session.summary}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><AudioLines className="h-5 w-5"/> Session Replay</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                                    <Avatar>
                                        <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="audio waveform" />
                                        <AvatarFallback>AU</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-medium">interview_session_{session.id}.mp3</p>
                                        <Progress value={30} className="h-1 mt-2"/>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5"/> Transcript</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">Full transcript is available for download.</p>
                                <Button variant="outline" className="w-full mt-4">Download PDF</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Interview Transcript & Real-time Feedback</CardTitle>
                        <CardDescription>Review the conversation and the feedback given in real-time.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {session.transcript.map((item, index) => (
                            <div key={index} className="flex gap-4">
                                <Avatar>
                                    <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint={item.speaker === 'AI' ? `robot avatar` : `person avatar`} />
                                    <AvatarFallback>{item.speaker === 'AI' ? 'AI' : 'You'}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="font-semibold">{item.speaker === 'AI' ? 'MinuteCoach AI' : 'You'}</p>
                                    <div className="prose prose-sm max-w-none text-muted-foreground">{item.text}</div>
                                    {item.speaker === 'User' && (
                                        <div className="mt-2 p-3 bg-secondary rounded-lg text-sm">
                                            <p className="font-medium flex items-center gap-1.5"><Star className="h-4 w-4 text-yellow-500" /> Feedback:</p>
                                            <ul className="list-disc pl-5 mt-1 space-y-1">
                                                <li><span className="text-destructive font-medium">Filler words:</span> Used &quot;Uhm&quot;, &quot;like&quot;, &quot;you know&quot;. Try pausing to gather your thoughts.</li>
                                                <li><span className="text-success font-medium">Strength:</span> Good use of STAR method to structure the answer.</li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    )
}
