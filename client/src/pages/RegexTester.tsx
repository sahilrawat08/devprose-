import { useState, useMemo } from "react";
import { Type, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RegexTester() {
  const [pattern, setPattern] = useState("([A-Z])\\w+");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("Hello World from Developer Productivity Suite. Enjoy testing Regex!");

  const { matches, error, highlightedContent } = useMemo(() => {
    if (!pattern) {
      return { matches: [], error: null, highlightedContent: testString };
    }
    try {
      const regex = new RegExp(pattern, flags);
      const newMatches = [];
      let match;

      // Handle non-global regex to avoid infinite loops if exec is called repeatedly
      if (!regex.global) {
        match = regex.exec(testString);
        if (match) newMatches.push(match);
      } else {
        while ((match = regex.exec(testString)) !== null) {
          if (match[0] === "") {
            regex.lastIndex++; // prevent infinite loop on empty matches
          }
          newMatches.push(match);
        }
      }

      // Generate highlighted HTML securely
      const parts = [];
      let lastIndex = 0;
      
      for (const m of newMatches) {
        if (m.index > lastIndex) {
          parts.push(testString.substring(lastIndex, m.index));
        }
        parts.push(
          <mark key={m.index} className="bg-primary/20 text-primary font-bold rounded-sm px-0.5">
            {m[0]}
          </mark>
        );
        lastIndex = m.index + m[0].length;
      }
      if (lastIndex < testString.length) {
        parts.push(testString.substring(lastIndex));
      }

      return { matches: newMatches, error: null, highlightedContent: parts.length > 0 ? parts : testString };
    } catch (e: any) {
      return { matches: [], error: e.message, highlightedContent: testString };
    }
  }, [pattern, flags, testString]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Regex Tester</h1>
        <p className="text-muted-foreground mt-2">
          Test regular expressions with real-time match highlighting.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="w-5 h-5" />
                Expression
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2 items-start">
                <div className="space-y-2 flex-1">
                  <Label>Pattern</Label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-muted-foreground font-mono">/</span>
                    <Input 
                      value={pattern}
                      onChange={(e) => setPattern(e.target.value)}
                      className="font-mono pl-7 text-base"
                      placeholder="pattern"
                    />
                  </div>
                </div>
                <div className="space-y-2 w-24">
                  <Label>Flags</Label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-muted-foreground font-mono">/</span>
                    <Input 
                      value={flags}
                      onChange={(e) => setFlags(e.target.value)}
                      className="font-mono pl-7 text-base"
                      placeholder="gimsuy"
                    />
                  </div>
                </div>
              </div>
              
              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm mt-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>Invalid regular expression: {error}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Test String</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
                className="min-h-[120px] font-mono text-sm resize-y"
                placeholder="Enter text here..."
                spellCheck={false}
              />
              
              <div className="space-y-2">
                <Label>Highlighted Matches</Label>
                <div className="min-h-[120px] w-full rounded-md border bg-muted/30 p-3 font-mono text-sm whitespace-pre-wrap break-words">
                  {highlightedContent}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Match Results</CardTitle>
              <CardDescription>
                {matches.length} {matches.length === 1 ? "match" : "matches"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {matches.length > 0 ? (
                <div className="space-y-4 max-h-[500px] overflow-auto pr-2">
                  {matches.map((m, i) => (
                    <div key={i} className="space-y-1 p-3 bg-muted rounded-md text-sm border">
                      <div className="font-mono font-medium text-primary break-all">
                        {m[0]}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Index: {m.index} • Length: {m[0].length}
                      </div>
                      {m.length > 1 && (
                        <div className="mt-2 pt-2 border-t text-xs">
                          <span className="font-semibold">Groups:</span>
                          <ul className="mt-1 space-y-1">
                            {Array.from(m).slice(1).map((group, gi) => (
                              <li key={gi} className="font-mono break-all">
                                <span className="text-muted-foreground mr-1">${gi + 1}:</span> 
                                {group || <span className="italic opacity-50">undefined</span>}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No matches found for this pattern.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
