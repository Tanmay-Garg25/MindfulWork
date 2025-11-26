import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Book, Phone, Video, Headphones } from "lucide-react";

const Resources = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-center mb-6">Wellness Resources</h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Curated tools, hotlines, and resources to support your mental health journey.
          </p>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Crisis Support</h2>
            <Card className="p-6 shadow-card bg-destructive/5 border-destructive/20">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                If You're in Crisis
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>988 Suicide & Crisis Lifeline:</strong> Call or text 988 (available 24/7)</p>
                <p><strong>Crisis Text Line:</strong> Text HOME to 741741</p>
                <p><strong>SAMHSA National Helpline:</strong> 1-800-662-4357 (24/7, free, confidential)</p>
              </div>
            </Card>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Meditation & Mindfulness Apps</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 shadow-card">
                <Headphones className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Headspace</h3>
                <p className="text-muted-foreground mb-4">Guided meditations, sleep sounds, and mindfulness exercises for all levels.</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.headspace.com" target="_blank" rel="noopener noreferrer">
                    Visit Site <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </Card>

              <Card className="p-6 shadow-card">
                <Headphones className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Calm</h3>
                <p className="text-muted-foreground mb-4">Sleep stories, breathing programs, and meditation for reducing anxiety.</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.calm.com" target="_blank" rel="noopener noreferrer">
                    Visit Site <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </Card>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Mental Health Organizations</h2>
            <div className="space-y-4">
              <Card className="p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <Book className="w-6 h-6 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">National Alliance on Mental Illness (NAMI)</h3>
                    <p className="text-muted-foreground mb-3">Education, support groups, and advocacy for mental health conditions.</p>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://www.nami.org" target="_blank" rel="noopener noreferrer">
                        Learn More <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <Book className="w-6 h-6 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">Mental Health America</h3>
                    <p className="text-muted-foreground mb-3">Free mental health screening tools and educational resources.</p>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://www.mhanational.org" target="_blank" rel="noopener noreferrer">
                        Learn More <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6">Recommended Reading</h2>
            <div className="space-y-4">
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-2">The Burnout Fix by Jacinta M. Jiménez</h3>
                <p className="text-muted-foreground">Science-based strategies to overcome exhaustion and increase productivity.</p>
              </Card>
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-2">Wherever You Go, There You Are by Jon Kabat-Zinn</h3>
                <p className="text-muted-foreground">Mindfulness meditation in everyday life, from the founder of MBSR.</p>
              </Card>
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-2">The Stress Solution by Dr. Rangan Chatterjee</h3>
                <p className="text-muted-foreground">Four-week plan to reduce stress and build resilience.</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;