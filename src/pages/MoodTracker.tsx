import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Smile, Meh, Frown, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MoodEntry {
  id: string;
  mood: "good" | "neutral" | "bad";
  note: string;
  date: string;
}

const MoodTracker = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [note, setNote] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("moodEntries");
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const addEntry = (mood: "good" | "neutral" | "bad") => {
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      mood,
      note,
      date: new Date().toISOString(),
    };
    const updated = [newEntry, ...entries].slice(0, 30);
    setEntries(updated);
    localStorage.setItem("moodEntries", JSON.stringify(updated));
    setNote("");
    toast({ title: "Mood logged!", description: "Your entry has been saved." });
  };

  const exportCSV = () => {
    const csv = ["Date,Mood,Note", ...entries.map(e => `${new Date(e.date).toLocaleString()},${e.mood},"${e.note}"`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mood-tracker.csv";
    a.click();
  };

  const last7 = entries.slice(0, 7);

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-center mb-6">Daily Mood Tracker</h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Track your emotional patterns over time. Understanding your moods helps you identify triggers and develop better coping strategies.
          </p>

          <Card className="p-8 shadow-card calm-gradient mb-12">
            <h2 className="text-2xl font-semibold mb-6 text-center">How are you feeling today?</h2>
            <div className="flex justify-center gap-4 mb-6">
              <Button onClick={() => addEntry("good")} size="lg" variant="outline" className="flex-col h-auto py-6 px-8">
                <Smile className="w-12 h-12 mb-2 text-calm-green" />
                <span>Good</span>
              </Button>
              <Button onClick={() => addEntry("neutral")} size="lg" variant="outline" className="flex-col h-auto py-6 px-8">
                <Meh className="w-12 h-12 mb-2 text-calm-blue" />
                <span>Neutral</span>
              </Button>
              <Button onClick={() => addEntry("bad")} size="lg" variant="outline" className="flex-col h-auto py-6 px-8">
                <Frown className="w-12 h-12 mb-2 text-destructive" />
                <span>Stressed</span>
              </Button>
            </div>
            <Textarea
              placeholder="Add a note about your day (optional)..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mb-4"
              rows={3}
            />
          </Card>

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Recent Entries</h2>
            {entries.length > 0 && (
              <Button onClick={exportCSV} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            )}
          </div>

          {entries.length === 0 ? (
            <Card className="p-12 text-center shadow-card">
              <p className="text-muted-foreground">No entries yet. Start tracking your mood above!</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {last7.map((entry) => (
                <Card key={entry.id} className="p-6 shadow-card">
                  <div className="flex items-start gap-4">
                    {entry.mood === "good" && <Smile className="w-8 h-8 text-calm-green flex-shrink-0" />}
                    {entry.mood === "neutral" && <Meh className="w-8 h-8 text-calm-blue flex-shrink-0" />}
                    {entry.mood === "bad" && <Frown className="w-8 h-8 text-destructive flex-shrink-0" />}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold capitalize">{entry.mood}</span>
                        <span className="text-sm text-muted-foreground">{new Date(entry.date).toLocaleString()}</span>
                      </div>
                      {entry.note && <p className="text-muted-foreground">{entry.note}</p>}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;