"use client";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { db } from "@/lib/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Briefcase, Globe, GraduationCap, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";

export type InterviewType = {
    id: string;
    label: string;
    price: string; // e.g. "₵1.50/min"
    assistantId: string;
};

const iconMap = {
    job: <Briefcase className="h-4 w-4" />,
    visa: <Globe className="h-4 w-4" />,
    school: <GraduationCap className="h-4 w-4" />,
}

export default function AdminDashboardPage() {
    const [interviewTypes, setInterviewTypes] = useState<InterviewType[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchPricing = async () => {
            setLoading(true);
            const pricingDocRef = doc(db, "settings", "interviewPricing");
            const pricingDoc = await getDoc(pricingDocRef);

            if (pricingDoc.exists()) {
                setInterviewTypes(pricingDoc.data().types);
            } else {
                // Initialize with default values if not present
                const defaultTypes = [
                    { id: "job", label: "Job Interview", price: "₵1.50/min", assistantId: 'a2e15c05-74d5-494f-8979-a0b068019eec' },
                    { id: "visa", label: "Visa Interview (Expert)", price: "₵2.50/min", assistantId: 'a2e15c05-74d5-494f-8979-a0b068019eec' },
                    { id: "school", label: "School Admission", price: "₵1.50/min", assistantId: 'a2e15c05-74d5-494f-8979-a0b068019eec' },
                ];
                setInterviewTypes(defaultTypes);
                await setDoc(pricingDocRef, { types: defaultTypes });
            }
            setLoading(false);
        };
        fetchPricing();
    }, []);

    const handlePriceChange = (id: string, newPrice: string) => {
        setInterviewTypes(prevTypes =>
            prevTypes.map(type =>
                type.id === id ? { ...type, price: newPrice } : type
            )
        );
    };

    const handleSaveChanges = async () => {
        setSaving(true);
        try {
            const pricingDocRef = doc(db, "settings", "interviewPricing");
            await setDoc(pricingDocRef, { types: interviewTypes });
            toast({ title: "Success", description: "Pricing updated successfully." });
        } catch (error) {
            console.error("Failed to save pricing:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to update pricing." });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <AppShell>
                <div className="flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </AppShell>
        )
    }

    return (
        <AppShell>
            <div className="flex flex-col gap-8 max-w-2xl mx-auto">
                <div>
                    <h1 className="text-2xl font-semibold mb-2">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage application settings.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Interview Pricing</CardTitle>
                        <CardDescription>Update the per-minute price for each interview type.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {interviewTypes.map((type) => (
                            <div key={type.id} className="flex items-end gap-4">
                                <div className="flex-1 space-y-2">
                                    <Label htmlFor={`price-${type.id}`} className="flex items-center gap-2">
                                        {iconMap[type.id as keyof typeof iconMap]}
                                        {type.label}
                                    </Label>
                                    <Input
                                        id={`price-${type.id}`}
                                        value={type.price}
                                        onChange={(e) => handlePriceChange(type.id, e.target.value)}
                                        placeholder="e.g., ₵1.50/min"
                                    />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <div className="flex justify-end">
                    <Button onClick={handleSaveChanges} disabled={saving}>
                        {saving ? <Loader2 className="animate-spin" /> : "Save Changes"}
                    </Button>
                </div>
            </div>
        </AppShell>
    );
}
