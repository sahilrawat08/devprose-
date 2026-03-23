import { useState, useMemo } from "react";
import cronstrue from "cronstrue";
import { Clock, Copy, RefreshCw, Info, CalendarClock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function CronBuilder() {
  const [expression, setExpression] = useState("* * * * *");
  
  const humanReadable = useMemo(() => {
    try {
      if (!expression.trim()) return "Enter a valid cron expression";
      return cronstrue.toString(expression, { throwExceptionOnParseError: true });
    } catch (e: any) {
      return `Error: ${e.toString()}`;
    }
  }, [expression]);

  const parts = expression.split(" ");
  const [minute, hour, dom, month, dow] = [
    parts[0] || "",
    parts[1] || "",
    parts[2] || "",
    parts[3] || "",
    parts[4] || ""
  ];

  const updatePart = (index: number, value: string) => {
    const newParts = [...parts];
    newParts[index] = value;
    // ensure exactly 5 parts
    while (newParts.length < 5) newParts.push("*");
    setExpression(newParts.slice(0, 5).join(" "));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(expression);
    toast("Copied to clipboard!");
  };

  const isError = humanReadable.startsWith("Error:");

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Cron Builder</h1>
        <p className="text-muted-foreground mt-2">
          Generate, validate, and convert Cron expressions into human-readable text.
        </p>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="py-8 flex flex-col items-center justify-center text-center space-y-4">
          <CalendarClock className={`w-12 h-12 ${isError ? 'text-destructive' : 'text-primary'}`} />
          <h2 className={`text-2xl font-bold ${isError ? 'text-destructive' : 'text-foreground'}`}>
            {humanReadable}
          </h2>
          <div className="flex items-center gap-2">
            <Input 
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              className="font-mono text-center text-xl w-64 h-12 bg-background font-bold tracking-widest border-2"
            />
            <Button size="icon" className="h-12 w-12 border-2" variant="outline" onClick={copyToClipboard}>
              <Copy className="w-5 h-5 text-primary" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-5">
        {[
          { label: "Minute", val: minute, idx: 0, desc: "0-59" },
          { label: "Hour", val: hour, idx: 1, desc: "0-23" },
          { label: "Day (Month)", val: dom, idx: 2, desc: "1-31" },
          { label: "Month", val: month, idx: 3, desc: "1-12 or JAN-DEC" },
          { label: "Day (Week)", val: dow, idx: 4, desc: "0-6 or SUN-SAT" },
        ].map((part) => (
          <Card key={part.label} className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader className="p-4 pb-2 text-center">
              <CardTitle className="text-sm font-bold tracking-wider uppercase text-muted-foreground">{part.label}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-2">
              <Input 
                value={part.val}
                onChange={(e) => updatePart(part.idx, e.target.value)}
                className="font-mono text-center text-lg h-10 bg-muted/50 focus-visible:ring-primary"
              />
              <p className="text-[11px] text-center text-muted-foreground font-mono">{part.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Info className="w-4 h-4 text-primary" /> Common Examples
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { expr: "* * * * *", desc: "Every minute" },
              { expr: "0 * * * *", desc: "Every hour at minute 0" },
              { expr: "0 0 * * *", desc: "Every day at midnight" },
              { expr: "0 0 * * 0", desc: "Every Sunday at midnight" },
              { expr: "0 0 1 * *", desc: "First day of every month at midnight" },
              { expr: "*/5 * * * *", desc: "Every 5 minutes" },
            ].map(ex => (
              <Button 
                key={ex.expr} 
                variant="outline" 
                className="justify-start font-normal h-auto py-3 px-4 hover:bg-primary/5 transition-colors"
                onClick={() => setExpression(ex.expr)}
              >
                <div className="flex flex-col items-start gap-1">
                  <span className="font-mono font-bold text-primary">{ex.expr}</span>
                  <span className="text-xs text-muted-foreground">{ex.desc}</span>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
