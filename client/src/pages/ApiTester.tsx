import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Send, Globe, Database, Clock, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { useTheme } from "@/components/theme-provider";
import { toast } from "sonner";

export function ApiTester() {
  const { theme } = useTheme();
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/todos/1");
  const [reqBody, setReqBody] = useState("{\n  \n}");
  const [headersStr, setHeadersStr] = useState("{\n  \"Content-Type\": \"application/json\"\n}");
  
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [responseMeta, setResponseMeta] = useState({ status: 0, statusText: "", time: 0, size: 0 });

  const handleSend = async () => {
    if (!url) return toast.error("URL is required");
    setIsLoading(true);
    setResponse(null);
    
    const startTime = performance.now();
    try {
      let parsedHeaders = {};
      try {
        if (headersStr.trim()) parsedHeaders = JSON.parse(headersStr);
      } catch {
        toast.error("Invalid Headers JSON");
        setIsLoading(false);
        return;
      }

      const options: RequestInit = {
        method,
        headers: parsedHeaders,
      };

      if (method !== "GET" && method !== "HEAD") {
        options.body = reqBody;
      }

      const res = await fetch(url, options);
      const endTime = performance.now();
      
      const text = await res.text();
      let data = text;
      let isJson = false;
      try {
        data = JSON.parse(text);
        isJson = true;
      } catch {}

      setResponseMeta({
        status: res.status,
        statusText: res.statusText,
        time: Math.round(endTime - startTime),
        size: new Blob([text]).size
      });
      
      setResponse(isJson ? JSON.stringify(data, null, 2) : data);
    } catch (e: any) {
      setResponseMeta({ status: 0, statusText: "Error", time: 0, size: 0 });
      setResponse(`Error: ${e.message}\n\nNote: This might be due to CORS if hitting an external API from the browser.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <div className="flex-none flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Tester</h1>
          <p className="text-muted-foreground mt-1">Send REST requests and analyze responses.</p>
        </div>
      </div>

      <div className="flex-none flex gap-2 w-full">
        <Select value={method} onValueChange={setMethod}>
          <SelectTrigger className="w-32 font-bold font-mono">
            <SelectValue placeholder="Method" />
          </SelectTrigger>
          <SelectContent>
            {["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"].map(m => (
              <SelectItem key={m} value={m} className="font-mono">{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input 
          value={url} 
          onChange={e => setUrl(e.target.value)} 
          placeholder="https://api.example.com/v1/users"
          className="flex-1 font-mono text-base"
        />
        <Button onClick={handleSend} disabled={isLoading} className="w-24 gap-2 border-primary/50" variant="default">
          {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          Send
        </Button>
      </div>

      <div className="flex-1 grid lg:grid-cols-2 gap-4 min-h-0">
        <Card className="flex flex-col min-h-0 overflow-hidden shadow-sm">
          <Tabs defaultValue="body" className="flex-1 flex flex-col min-h-0">
            <div className="flex-none px-4 pt-4 border-b bg-muted/10">
              <TabsList className="bg-transparent h-auto p-0 mb-[-1px] w-full justify-start space-x-6">
                <TabsTrigger value="body" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 pt-0 text-sm font-semibold">
                  Request Body
                </TabsTrigger>
                <TabsTrigger value="headers" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 pt-0 text-sm font-semibold">
                  Headers
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="body" className="flex-1 m-0 p-0 relative min-h-0 bg-[#fffffe] dark:bg-[#1e1e1e]">
              <div className="absolute inset-0">
                <Editor
                  height="100%"
                  language="json"
                  theme={theme === "dark" ? "vs-dark" : "light"}
                  value={reqBody}
                  onChange={v => setReqBody(v || "")}
                  options={{ minimap: { enabled: false }, formatOnPaste: true, padding: { top: 16 } }}
                />
              </div>
            </TabsContent>
            
            <TabsContent value="headers" className="flex-1 m-0 p-0 relative min-h-0 bg-[#fffffe] dark:bg-[#1e1e1e]">
              <div className="absolute inset-0">
                <Editor
                  height="100%"
                  language="json"
                  theme={theme === "dark" ? "vs-dark" : "light"}
                  value={headersStr}
                  onChange={v => setHeadersStr(v || "")}
                  options={{ minimap: { enabled: false }, padding: { top: 16 } }}
                />
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        <Card className="flex flex-col min-h-0 overflow-hidden relative shadow-sm border-l-4 border-l-primary/30">
          <div className="flex-none h-14 border-b flex items-center justify-between px-4 bg-muted/20">
            <div className="font-semibold tracking-wide text-sm">Response View</div>
            {responseMeta.status !== 0 && (
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className={`px-2.5 py-1 rounded-sm font-bold shadow-sm ${responseMeta.status < 400 ? 'bg-green-500/20 text-green-600 dark:text-green-400' : 'bg-red-500/20 text-red-600 dark:text-red-400'}`}>
                  {responseMeta.status} {responseMeta.statusText}
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground"><Clock className="w-3.5 h-3.5" /> {responseMeta.time} ms</span>
                <span className="flex items-center gap-1.5 text-muted-foreground"><Database className="w-3.5 h-3.5" /> {(responseMeta.size / 1024).toFixed(2)} KB</span>
              </div>
            )}
          </div>
          
          <div className="flex-1 relative bg-[#fffffe] dark:bg-[#1e1e1e]">
            {response === null ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/60 text-sm gap-4">
                <Globe className="w-12 h-12 opacity-20" />
                <p>Enter a URL and send the request to see the response</p>
              </div>
            ) : (
              <Editor
                height="100%"
                language="json"
                theme={theme === "dark" ? "vs-dark" : "light"}
                value={response}
                options={{ readOnly: true, minimap: { enabled: false }, padding: { top: 16 }, wordWrap: "on" }}
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
