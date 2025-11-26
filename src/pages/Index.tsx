import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Brain, Clock, Wind, BookOpen, Users } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  const [breatheCount, setBreatheCount] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);

  const startBreathingExercise = () => {
    setIsBreathing(true);
    setBreatheCount(4);
    const interval = setInterval(() => {
      setBreatheCount((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsBreathing(false);
          return 0;
        }
        return prev - 1;
      });
    }, 4000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-in-section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6 fade-in-section opacity-0">
              Find Balance in a Busy Workday
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto fade-in-section opacity-0" style={{ animationDelay: "0.1s" }}>
              Simple, reliable mental wellness methods for working professionals. Discover practical techniques to manage workplace stress, cultivate mindfulness, and maintain your wellbeing amidst demanding schedules and competing priorities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-section opacity-0" style={{ animationDelay: "0.2s" }}>
              <Button asChild size="lg" className="shadow-soft">
                <Link to="/breathe">Start Your Wellness Journey</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/blog">Explore Resources</Link>
              </Button>
            </div>

            {/* Quick Breathing Widget */}
            <div className="mt-12 fade-in-section opacity-0" style={{ animationDelay: "0.3s" }}>
              <Card className="p-6 shadow-card calm-gradient max-w-md mx-auto">
                <h3 className="text-xl font-semibold mb-4">2-Minute Calm Break</h3>
                {!isBreathing ? (
                  <Button onClick={startBreathingExercise} variant="secondary" className="w-full">
                    <Wind className="mr-2 h-5 w-5" />
                    Start Breathing Exercise
                  </Button>
                ) : (
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center animate-breathe">
                      <div className="w-16 h-16 rounded-full bg-primary"></div>
                    </div>
                    <p className="text-lg font-medium">Breathe in... hold... breathe out...</p>
                    <p className="text-sm text-muted-foreground mt-2">{breatheCount} cycles remaining</p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12 fade-in-section opacity-0">Why Mental Wellness Matters at Work</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 rounded-full bg-calm-blue/20 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-calm-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Enhanced Focus</h3>
              <p className="text-muted-foreground">
                Mindfulness practices improve concentration and cognitive performance, helping you stay present and productive throughout your workday.
              </p>
            </Card>

            <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 rounded-full bg-calm-green/20 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-calm-green" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Reduced Stress</h3>
              <p className="text-muted-foreground">
                Learn evidence-based techniques to lower cortisol levels, manage anxiety, and build resilience against workplace pressures.
              </p>
            </Card>

            <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0" style={{ animationDelay: "0.3s" }}>
              <div className="w-12 h-12 rounded-full bg-calm-lavender/20 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-calm-lavender" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Better Work-Life Balance</h3>
              <p className="text-muted-foreground">
                Establish healthy boundaries and sustainable routines that protect your personal time and prevent burnout.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stress Management Tips */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-12 fade-in-section opacity-0">Quick Stress Management Tips</h2>
            <div className="space-y-6">
              <Card className="p-6 shadow-card fade-in-section opacity-0" style={{ animationDelay: "0.1s" }}>
                <h3 className="text-lg font-semibold mb-2">The 4-4-4 Breathing Technique</h3>
                <p className="text-muted-foreground">
                  Inhale through your nose for 4 counts, hold your breath for 4 counts, then exhale slowly for 4 counts. Repeat 3-5 times to activate your body's relaxation response. This simple technique can be done anywhere, anytime.
                </p>
              </Card>

              <Card className="p-6 shadow-card fade-in-section opacity-0" style={{ animationDelay: "0.2s" }}>
                <h3 className="text-lg font-semibold mb-2">The 3-3-3 Grounding Rule</h3>
                <p className="text-muted-foreground">
                  When feeling overwhelmed, name 3 things you can see, 3 sounds you can hear, and move 3 parts of your body. This mindfulness technique anchors you to the present moment and interrupts anxious thought patterns.
                </p>
              </Card>

              <Card className="p-6 shadow-card fade-in-section opacity-0" style={{ animationDelay: "0.3s" }}>
                <h3 className="text-lg font-semibold mb-2">Micro-Breaks Every 90 Minutes</h3>
                <p className="text-muted-foreground">
                  Set a gentle reminder to step away from your screen every 90 minutes. Stand, stretch, take 10 deep breaths, and look at something 20 feet away for 20 seconds. These brief pauses dramatically improve focus and reduce eye strain.
                </p>
              </Card>

              <Card className="p-6 shadow-card fade-in-section opacity-0" style={{ animationDelay: "0.4s" }}>
                <h3 className="text-lg font-semibold mb-2">Progressive Muscle Relaxation</h3>
                <p className="text-muted-foreground">
                  Tense each muscle group for 5 seconds, then release. Start with your fists, move through your arms, shoulders, face, and down to your toes. This practice releases physical tension and promotes body awareness.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mindfulness Exercises */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-center mb-12 fade-in-section opacity-0">Quick Mindfulness Exercises</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0">
                <BookOpen className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">One-Minute Meditation</h3>
                <p className="text-muted-foreground mb-4">
                  Close your eyes and focus solely on your breath. When thoughts arise, gently acknowledge them and return to your breath. Even 60 seconds can reset your nervous system.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/breathe">Try It Now</Link>
                </Button>
              </Card>

              <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0" style={{ animationDelay: "0.1s" }}>
                <Heart className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Body Scan Exercise</h3>
                <p className="text-muted-foreground mb-4">
                  Mentally scan from your toes to your head, noticing any tension. Take 2-3 minutes to consciously relax each area. Perfect for reducing physical stress during long work sessions.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog">Learn More</Link>
                </Button>
              </Card>

              <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0" style={{ animationDelay: "0.2s" }}>
                <Wind className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Mindful Walking</h3>
                <p className="text-muted-foreground mb-4">
                  During a short walk, focus on the sensation of your feet touching the ground, the rhythm of your steps, and your surroundings. Transform your lunch break into a moving meditation.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/resources">Get Guide</Link>
                </Button>
              </Card>

              <Card className="p-6 shadow-card hover:shadow-soft transition-all fade-in-section opacity-0" style={{ animationDelay: "0.3s" }}>
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Mindful Eating</h3>
                <p className="text-muted-foreground mb-4">
                  Eat one meal away from your desk, engaging all your senses. Notice colors, textures, flavors, and aromas. This practice improves digestion and creates a genuine break from work.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog">Read Tips</Link>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12 fade-in-section opacity-0">What Professionals Are Saying</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 shadow-card fade-in-section opacity-0">
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-semibold">Sarah M.</span>
                <span className="text-sm text-muted-foreground">Marketing Manager</span>
              </div>
              <p className="text-muted-foreground italic">
                "The breathing exercises have transformed my work days. I used to feel overwhelmed by 2pm, but now I take quick mindfulness breaks and stay focused until evening."
              </p>
            </Card>

            <Card className="p-6 shadow-card fade-in-section opacity-0" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-semibold">James T.</span>
                <span className="text-sm text-muted-foreground">Software Developer</span>
              </div>
              <p className="text-muted-foreground italic">
                "The mood tracker helped me identify patterns in my stress levels. Now I proactively manage my energy instead of just reacting to burnout."
              </p>
            </Card>

            <Card className="p-6 shadow-card fade-in-section opacity-0" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-semibold">Priya K.</span>
                <span className="text-sm text-muted-foreground">Healthcare Worker</span>
              </div>
              <p className="text-muted-foreground italic">
                "As someone in a high-stress field, these practical tools are lifesavers. The resources are evidence-based and easy to implement during shifts."
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center calm-gradient rounded-2xl p-12 shadow-soft">
            <h2 className="mb-6">Ready to Prioritize Your Mental Wellbeing?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our curated resources, start tracking your moods, and discover practical exercises designed for your busy schedule.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/mood-tracker">Try Mood Tracker</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/resources">Browse Resources</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;