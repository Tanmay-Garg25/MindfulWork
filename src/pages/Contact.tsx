import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:support@mindfulwork.com?subject=Contact from ${name}&body=${encodeURIComponent(message)}%0D%0A%0D%0AFrom: ${email}`;
    window.location.href = mailtoLink;
    toast({ title: "Opening your email client...", description: "Your message will be pre-filled." });
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-center mb-6">Get In Touch</h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Have questions, feedback, or suggestions? We'd love to hear from you.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="p-6 shadow-card text-center">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-4">support@mindfulwork.com</p>
              <p className="text-sm text-muted-foreground">We typically respond within 24-48 hours</p>
            </Card>

            <Card className="p-6 shadow-card text-center">
              <MessageSquare className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Feedback</h3>
              <p className="text-muted-foreground mb-4">Your input helps us improve</p>
              <p className="text-sm text-muted-foreground">Share your experience and suggestions</p>
            </Card>
          </div>

          <Card className="p-8 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="How can we help you?"
                  rows={6}
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> This contact form uses your default email client. If you're experiencing technical issues or need immediate support, please call the crisis hotlines listed on our{" "}
              <a href="/resources" className="text-primary hover:underline">Resources page</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;