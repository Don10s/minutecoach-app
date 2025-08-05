import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const pricingTiers = [
  { name: "Pay as you go", credits: "10", price: "₵15", description: "Perfect for a quick practice.", features: ["General interview practice", "Basic feedback"], isPopular: false },
  { name: "Starter Pack", credits: "50", price: "₵70", originalPrice: "₵75", description: "Ideal for serious preparation.", features: ["General & Expert scenarios", "Detailed feedback", "Session replay"], isPopular: true },
  { name: "Pro Pack", credits: "100", price: "₵135", originalPrice: "₵150", description: "For intensive interview prep.", features: ["All features", "Priority support", "10% bonus credits"], isPopular: false },
];

const transactions = [
    {id: "txn_1", date: "2024-07-28", description: "Top-up: Starter Pack", amount: "-₵70.00", status: "Completed"},
    {id: "txn_2", date: "2024-07-27", description: "Usage: Visa Interview", amount: "8 Credits", status: "Deducted"},
    {id: "txn_3", date: "2024-07-25", description: "Usage: School Admission", amount: "15 Credits", status: "Deducted"},
    {id: "txn_4", date: "2024-07-20", description: "Top-up: Pay as you go", amount: "-₵15.00", status: "Completed"},
];

export default function BillingPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Billing & Credits</h1>
          <p className="text-muted-foreground">Manage your credits and view your transaction history.</p>
        </div>

        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Your Balance</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold">45 Credits</p>
                <p className="text-muted-foreground">Equivalent to ~30 minutes of standard practice.</p>
            </CardContent>
        </Card>

        <section>
            <h2 className="text-xl font-semibold mb-4">Top Up Your Credits</h2>
            <div className="grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
                <Card key={tier.name} className={cn("flex flex-col", tier.isPopular && "border-primary relative")}>
                    {tier.isPopular && <Badge className="absolute -top-3 right-4">POPULAR</Badge>}
                    <CardHeader>
                        <CardTitle>{tier.name}</CardTitle>
                        <p className="text-3xl font-bold">{tier.credits} <span className="text-lg font-medium text-muted-foreground">Credits</span></p>
                        <CardDescription>{tier.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 flex-1">
                        <p className="text-2xl font-semibold">{tier.price} {tier.originalPrice && <span className="text-lg font-normal text-muted-foreground line-through">{tier.originalPrice}</span>}</p>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {tier.features.map(feature => (
                                <li key={feature} className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">
                            <CreditCard className="mr-2 h-4 w-4" />
                            Buy Now
                        </Button>
                    </CardFooter>
                </Card>
            ))}
            </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount / Usage</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell>{tx.date}</TableCell>
                      <TableCell className="font-medium">{tx.description}</TableCell>
                      <TableCell className={cn(tx.amount.startsWith("-") ? "text-destructive" : "text-success")}>{tx.amount}</TableCell>
                      <TableCell>
                        <Badge variant={tx.status === "Completed" ? "default" : "secondary"}>{tx.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
