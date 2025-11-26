import { Card } from "@/components/ui/card";
import { Heart, Target, Users, Shield } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">About MindfulWork</h1>
            <p className="text-lg text-muted-foreground">
              We're dedicated to supporting working professionals in their journey toward better mental health, reduced stress, and sustainable work-life balance.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="mb-6">Our Mission</h2>
                <p className="text-muted-foreground mb-4">
                  Mental health matters, especially for working professionals who face unique pressures—tight deadlines, constant connectivity, performance expectations, and the challenge of maintaining personal wellbeing while pursuing career goals.
                </p>
                <p className="text-muted-foreground">
                  We created MindfulWork to provide accessible, evidence-based mental wellness tools that fit seamlessly into busy schedules. No complicated programs, no expensive memberships—just practical strategies you can implement today.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-primary/20 via-calm-blue/20 to-calm-green/20 flex items-center justify-center">
                  <Heart className="w-32 h-32 text-primary" />
                </div>
              </div>
            </div>

            {/* Values Cards */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <Card className="p-6 shadow-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Evidence-Based</h3>
                <p className="text-muted-foreground">
                  Every technique and resource we share is grounded in scientific research and proven effectiveness for stress management and mental wellness.
                </p>
              </Card>

              <Card className="p-6 shadow-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Accessible</h3>
                <p className="text-muted-foreground">
                  Mental wellness shouldn't be a luxury. Our free resources and simple tools make self-care achievable for everyone, regardless of schedule or budget.
                </p>
              </Card>

              <Card className="p-6 shadow-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Supportive</h3>
                <p className="text-muted-foreground">
                  We create a judgment-free space where you can explore what works for you, at your own pace, without pressure or unrealistic expectations.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-12">Why Mental Health Matters for Working Professionals</h2>
            <div className="space-y-6">
              <Card className="p-6 shadow-card">
                <h3 className="text-xl font-semibold mb-3">The Reality of Workplace Stress</h3>
                <p className="text-muted-foreground">
                  According to the American Psychological Association, 77% of workers experience physical symptoms from work-related stress, and 57% report emotional exhaustion. Workplace stress contributes to chronic health conditions, decreased productivity, and strained relationships. Yet, many professionals feel they don't have time or resources to address their mental health.
                </p>
              </Card>

              <Card className="p-6 shadow-card">
                <h3 className="text-xl font-semibold mb-3">The Burnout Epidemic</h3>
                <p className="text-muted-foreground">
                  Burnout isn't just feeling tired—it's a state of emotional, physical, and mental exhaustion caused by prolonged stress. The World Health Organization now recognizes burnout as an occupational phenomenon. Warning signs include chronic fatigue, cynicism about work, reduced professional efficacy, and difficulty concentrating. Without intervention, burnout can lead to serious health consequences and career setbacks.
                </p>
              </Card>

              <Card className="p-6 shadow-card">
                <h3 className="text-xl font-semibold mb-3">Healthy Coping Techniques Work</h3>
                <p className="text-muted-foreground">
                  The good news? Research consistently shows that simple, regular wellness practices significantly reduce stress and prevent burnout. Mindfulness meditation decreases anxiety and improves focus. Breathing exercises lower cortisol levels within minutes. Setting boundaries protects work-life balance. Physical movement releases tension. Social connection provides emotional support. You don't need to overhaul your entire life—small, consistent actions create meaningful change.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">Created by Professionals, for Professionals</h2>
            <Card className="p-8 shadow-card">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-calm-green mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl text-white font-bold">MW</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">The MindfulWork Team</h3>
              <p className="text-muted-foreground mb-4">
                Our team includes mental health professionals, workplace wellness experts, and individuals who've personally navigated the challenges of workplace stress. We understand the reality of demanding careers because we've lived it.
              </p>
              <p className="text-muted-foreground">
                We believe that prioritizing your mental health isn't selfish—it's essential. When you take care of yourself, you show up better in every area of life. We're here to make that easier.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">Our Commitment to You</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We commit to providing free, accessible, evidence-based resources that respect your time and meet you where you are. Whether you have 30 seconds for a breathing exercise or 10 minutes for a mindfulness practice, we've got tools that work for your reality.
            </p>
            <p className="text-lg text-muted-foreground">
              Your mental health matters. Your wellbeing is worth prioritizing. And you deserve support that actually fits into your life.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;