import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

const Breathe = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive) {
      interval = setInterval(() => {
        setCount((prev) => {
          if (prev <= 1) {
            setPhase((currentPhase) => {
              if (currentPhase === "inhale") return "hold";
              if (currentPhase === "hold") return "exhale";
              return "inhale";
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  const reset = () => {
    setIsActive(false);
    setPhase("inhale");
    setCount(4);
  };

  const getPhaseText = () => {
    switch (phase) {
      case "inhale": return "Breathe In";
      case "hold": return "Hold";
      case "exhale": return "Breathe Out";
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale": return "from-calm-blue to-primary";
      case "hold": return "from-calm-lavender to-calm-blue";
      case "exhale": return "from-calm-green to-primary";
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-6">Breathe With Me</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Take a few minutes to center yourself with this guided breathing exercise. Follow the visual cues and let stress melt away.
          </p>

          <Card className="p-12 shadow-card calm-gradient mb-12">
            <div className="flex flex-col items-center justify-center">
              <div 
                className={`w-64 h-64 rounded-full bg-gradient-to-br ${getPhaseColor()} flex items-center justify-center mb-8 transition-all duration-1000 ${
                  isActive && phase === "inhale" ? "scale-125" : isActive && phase === "exhale" ? "scale-75" : "scale-100"
                }`}
              >
                <div className="text-white text-center">
                  <div className="text-6xl font-bold mb-2">{count}</div>
                  <div className="text-2xl">{getPhaseText()}</div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={() => setIsActive(!isActive)}
                  className="w-32"
                >
                  {isActive ? (
                    <>
                      <Pause className="mr-2 h-5 w-5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-5 w-5" />
                      Start
                    </>
                  )}
                </Button>
                <Button size="lg" variant="outline" onClick={reset}>
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Reset
                </Button>
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-semibold mb-3">Box Breathing (4-4-4-4)</h3>
              <p className="text-muted-foreground">
                This technique, used by Navy SEALs, helps calm your nervous system. Breathe in for 4, hold for 4, exhale for 4, hold for 4.
              </p>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-semibold mb-3">The 3-3-3 Rule</h3>
              <p className="text-muted-foreground">
                A simpler variation: breathe in for 3 counts, hold for 3, exhale for 3. Perfect for quick stress relief during busy moments.
              </p>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-semibold mb-3">When to Practice</h3>
              <p className="text-muted-foreground">
                Before meetings, after stressful events, when feeling anxious, first thing in the morning, or before bed. Consistency matters more than duration.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breathe;