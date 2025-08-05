"use client";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useUser } from "@/lib/firebase/auth";
import { db } from "@/lib/firebase/client";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { updateUserProfile } from "./actions";

export default function SettingsPage() {
    const { user, loading: userLoading } = useUser();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [autoTopUp, setAutoTopUp] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (user) {
            const fetchUserData = async () => {
                setLoading(true);
                const userDocRef = doc(db, "users", user.uid);
                const userDoc = await getDoc(userDocRef);
                if (userDoc.exists()) {
                    const data = userDoc.data();
                    setName(data.displayName || "");
                    setPhone(data.phone || "");
                    setAutoTopUp(data.autoTopUp || false);
                }
                setLoading(false);
            };
            fetchUserData();
        } else if (!userLoading) {
             setLoading(false);
        }
    }, [user, userLoading]);

    const handleSaveChanges = async () => {
        setSaving(true);
        try {
            const result = await updateUserProfile({
                displayName: name,
                phone: phone,
                autoTopUp: autoTopUp,
            });

            if (result.success) {
                toast({
                    title: "Success",
                    description: result.message,
                });
            } else {
                 toast({
                    variant: "destructive",
                    title: "Error",
                    description: result.message,
                });
            }

        } catch (error: any) {
             toast({
                variant: "destructive",
                title: "Error",
                description: "An unexpected error occurred.",
            });
        } finally {
            setSaving(false);
        }
    };
    
    if (loading || userLoading) {
        return (
            <AppShell>
                 <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </AppShell>
        )
    }


  return (
    <AppShell>
      <div className="flex flex-col gap-8 max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account and notification preferences.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" value={user?.email ?? ""} readOnly disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number (for WhatsApp)</Label>
              <Input id="phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+233 24 123 4567" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Billing</CardTitle>
            <CardDescription>Manage your billing settings.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Auto Top-up Credits</p>
                    <p className="text-sm text-muted-foreground">Automatically buy credits when your balance is low.</p>
                </div>
                <Switch checked={autoTopUp} onCheckedChange={setAutoTopUp} id="auto-billing" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Customize your experience.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
              <Label htmlFor="language">Preferred Language</Label>
              <Select defaultValue="en">
                <SelectTrigger id="language">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="en-pidgin">Pidgin</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label htmlFor="accent">Simulated Interviewer Accent</Label>
              <Select defaultValue="american">
                <SelectTrigger id="accent">
                  <SelectValue placeholder="Select accent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="american">American</SelectItem>
                  <SelectItem value="british">British</SelectItem>
                  <SelectItem value="nigerian">Nigerian</SelectItem>
                  <SelectItem value="none">No specific accent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Manage how you receive notifications.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive session summaries and updates.</p>
                </div>
                <Switch defaultChecked id="email-notifications" />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">WhatsApp Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive session summaries via WhatsApp.</p>
                </div>
                <Switch defaultChecked id="whatsapp-notifications" />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Low Balance Alerts</p>
                    <p className="text-sm text-muted-foreground">Get an SMS when your credits are low.</p>
                </div>
                <Switch id="low-balance-alerts" />
            </div>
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
