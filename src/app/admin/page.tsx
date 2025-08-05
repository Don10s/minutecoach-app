
"use client";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { db } from "@/lib/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Briefcase, Globe, GraduationCap, Loader2, PlusCircle, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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

    const handleFieldChange = (index: number, field: keyof InterviewType, value: string) => {
        setInterviewTypes(prevTypes => {
            const newTypes = [...prevTypes];
            newTypes[index] = { ...newTypes[index], [field]: value };
            return newTypes;
        });
    };
    
    const addNewType = () => {
        const newId = `new-type-${Date.now()}`;
        setInterviewTypes(prev => [...prev, {id: newId, label: "New Interview Type", price: "₵0.00/min", assistantId: ""}]);
    }

    const removeType = (indexToRemove: number) => {
        setInterviewTypes(prev => prev.filter((_, index) => index !== indexToRemove));
    }


    const handleSaveChanges = async () => {
        setSaving(true);
        try {
            // Basic validation
            for (const type of interviewTypes) {
                if (!type.id || !type.label || !type.price || !type.assistantId) {
                    toast({ variant: "destructive", title: "Error", description: `All fields are required for "${type.label || 'new type'}".` });
                    setSaving(false);
                    return;
                }
            }

            const pricingDocRef = doc(db, "settings", "interviewPricing");
            await setDoc(pricingDocRef, { types: interviewTypes });
            toast({ title: "Success", description: "Settings updated successfully." });
        } catch (error) {
            console.error("Failed to save pricing:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to update settings." });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold mb-2">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage application settings and interview types.</p>
                </div>
                 <Button onClick={addNewType}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Type
                </Button>
            </div>

            <div className="space-y-6">
                {interviewTypes.map((type, index) => (
                    <Card key={type.id}>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="flex items-center gap-2">
                               {iconMap[type.id as keyof typeof iconMap] || <Briefcase className="h-4 w-4"/>}
                                <CardTitle className="text-xl">{type.label}</CardTitle>
                            </div>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the <strong>{type.label}</strong> interview type.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => removeType(index)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                             <div className="space-y-2">
                                <Label htmlFor={`id-${index}`}>Type ID</Label>
                                <Input id={`id-${index}`} value={type.id} onChange={e => handleFieldChange(index, 'id', e.target.value)} placeholder="e.g., job" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor={`label-${index}`}>Label</Label>
                                <Input id={`label-${index}`} value={type.label} onChange={e => handleFieldChange(index, 'label', e.target.value)} placeholder="e.g., Job Interview" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor={`price-${index}`}>Price</Label>
                                <Input id={`price-${index}`} value={type.price} onChange={e => handleFieldChange(index, 'price', e.target.value)} placeholder="e.g., ₵1.50/min" />
                            </div>
                             <div className="space-y-2 md:col-span-2">
                                <Label htmlFor={`assistant-${index}`}>Vapi Assistant ID</Label>
                                <Input id={`assistant-${index}`} value={type.assistantId} onChange={e => handleFieldChange(index, 'assistantId', e.target.value)} placeholder="Vapi Assistant ID" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="flex justify-end mt-4">
                <Button onClick={handleSaveChanges} disabled={saving} size="lg">
                    {saving ? <Loader2 className="animate-spin" /> : "Save All Changes"}
                </Button>
            </div>
        </div>
    );
}
