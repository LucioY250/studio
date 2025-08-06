"use client";

import { useState } from "react";
import { type UserProfile } from "@/lib/types";
import { getPersonalizedCoffeeRecommendation } from "./actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, User, History, MessageSquare, Gift } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProfileClient({ userProfile }: { userProfile: UserProfile }) {
  const [preferences, setPreferences] = useState(userProfile.preferences);
  const [feedback, setFeedback] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    setRecommendation("");
    const orderHistoryString = userProfile.orderHistory
      .map(o => o.items.map(i => `${i.quantity}x ${i.productName}`).join(', '))
      .join('; ');
    
    try {
      const result = await getPersonalizedCoffeeRecommendation({
        orderHistory: orderHistoryString,
        preferences,
      });
      setRecommendation(result.recommendations);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get recommendations. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedbackSubmit = () => {
    if(!feedback.trim()) {
      toast({
        variant: "destructive",
        title: "Empty Feedback",
        description: "Please write your feedback before submitting.",
      });
      return;
    }
    toast({
      title: "Feedback Submitted!",
      description: "Thank you for helping us improve Café AURA.",
    });
    setFeedback("");
  };

  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto md:h-12">
        <TabsTrigger value="profile" className="py-2"><User className="w-4 h-4 mr-2" />Profile</TabsTrigger>
        <TabsTrigger value="history" className="py-2"><History className="w-4 h-4 mr-2" />Order History</TabsTrigger>
        <TabsTrigger value="ai" className="py-2"><Sparkles className="w-4 h-4 mr-2" />AI Assistant</TabsTrigger>
        <TabsTrigger value="feedback" className="py-2"><MessageSquare className="w-4 h-4 mr-2" />Feedback</TabsTrigger>
      </TabsList>

      <TabsContent value="profile" className="mt-6">
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardHeader className="flex flex-col items-center text-center">
              <Avatar className="w-24 h-24 mb-4 border-4 border-primary">
                <AvatarImage src={userProfile.avatar} alt={userProfile.name} data-ai-hint={userProfile.avatarHint} />
                <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline text-2xl">{userProfile.name}</CardTitle>
              <CardDescription>{userProfile.email}</CardDescription>
            </CardHeader>
          </Card>
          <Card className="md:col-span-2">
             <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Gift className="w-5 h-5 text-primary"/>Loyalty Program</CardTitle>
                <CardDescription>Earn points with every purchase and get free coffee!</CardDescription>
             </CardHeader>
             <CardContent>
                <div className="flex justify-between items-center mb-2 font-body">
                    <span className="text-muted-foreground">Your Points</span>
                    <span className="font-bold text-primary">{userProfile.loyaltyPoints} / 10</span>
                </div>
                <Progress value={userProfile.loyaltyPoints * 10} className="w-full" />
                <p className="text-sm text-muted-foreground mt-2 text-center">
                    {10 - userProfile.loyaltyPoints} more points until your next free coffee!
                </p>
             </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="history" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Order History</CardTitle>
            <CardDescription>Your past orders at Café AURA.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userProfile.orderHistory.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>{order.items.map(i => `${i.quantity}x ${i.productName}`).join(', ')}</TableCell>
                    <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="ai" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">AI Coffee Recommender</CardTitle>
            <CardDescription>Not sure what to try next? Let our AI assistant help you based on your taste preferences and order history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="preferences" className="font-bold font-headline">Your Preferences</Label>
              <Textarea
                id="preferences"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., I like creamy, sweet coffees..."
                className="mt-2 font-body"
                rows={4}
              />
            </div>
            <Button onClick={handleGetRecommendation} disabled={isLoading}>
              {isLoading ? "Thinking..." : "Get Recommendation"}
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
          {recommendation && (
            <CardFooter>
              <Card className="w-full bg-secondary">
                <CardHeader>
                  <CardTitle className="font-headline text-lg">Our Suggestion For You</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body whitespace-pre-wrap">{recommendation}</p>
                </CardContent>
              </Card>
            </CardFooter>
          )}
        </Card>
      </TabsContent>

      <TabsContent value="feedback" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Share Your Feedback</CardTitle>
            <CardDescription>Your thoughts help us grow. Let us know about your experience or any ideas you have!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="feedback" className="font-bold font-headline">Your Message</Label>
              <Textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Tell us what you think..."
                className="mt-2 font-body"
                rows={6}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleFeedbackSubmit}>Submit Feedback</Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
