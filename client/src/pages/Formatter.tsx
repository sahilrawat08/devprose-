import { useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import { Play, Copy, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export function Formatter() {
  const { theme } = useTheme();
  const [code, setCode] = useState("{\n\"hello\": \"world\",\n\"active\":true\n}");
  const [language, setLanguage] = useState("json");
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' });

  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
  };

  const handleFormat = () => {
    try {
      if (language === "json") {
        const parsed = JSON.parse(code);
        setCode(JSON.stringify(parsed, null, 2));
        setStatus({ type: 'success', message: 'Valid JSON. Formatted successfully.' });
        toast.success("JSON Formatted");
      } else {
        // Use monaco's built-in format document if available
        if (editorRef.current) {
          editorRef.current.getAction('editor.action.formatDocument').run().then(() => {
            setStatus({ type: 'success', message: `Formatted ${language} successfully.` });
            toast.success("Formatted");
          }).catch(() => {
            setStatus({ type: 'error', message: 'Formatting for this language is not natively supported or failed.' });
          });
        }
      }
    } catch (e: any) {
      setStatus({ type: 'error', message: `Invalid JSON: ${e.message}` });
      toast.error("Invalid JSON");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    toast("Copied to clipboard!");
  };

  const handleClear = () => {
    setCode("");
    setStatus({ type: 'idle', message: '' });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex-none">
        <h1 className="text-3xl font-bold tracking-tight">Code Formatter & Validator</h1>
        <p className="text-muted-foreground mt-2">
          Format, validate, and minify JSON, HTML, CSS, and JS using Monaco Editor.
        </p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 relative overflow-hidden">
        <CardHeader className="py-4 border-b flex-none">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Tabs value={language} onValueChange={setLanguage} className="w-auto">
                <TabsList>
                  <TabsTrigger value="json">JSON</TabsTrigger>
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="html">HTML</TabsTrigger>
                  <TabsTrigger value="css">CSS</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleClear} className="h-8">
                <RefreshCw className="w-4 h-4 mr-2" /> Clear
              </Button>
              <Button variant="outline" size="sm" onClick={handleCopy} className="h-8">
                <Copy className="w-4 h-4 mr-2" /> Copy
              </Button>
              <Button size="sm" onClick={handleFormat} className="h-8">
                <Play className="w-4 h-4 mr-2" /> Format
              </Button>
            </div>
          </div>
        </CardHeader>
        
        {status.type !== 'idle' && (
          <div className={`px-6 py-3 border-b text-sm flex items-center gap-2 flex-none ${
            status.type === 'success' ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-destructive/10 text-destructive'
          }`}>
            {status.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {status.message}
          </div>
        )}

        <CardContent className="flex-1 p-0 relative min-h-0 bg-[#fffffe] dark:bg-[#1e1e1e]">
          <Editor
            height="100%"
            language={language}
            theme={theme === "dark" ? "vs-dark" : "light"}
            value={code}
            onChange={(val) => setCode(val || "")}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              wordWrap: "on",
              formatOnPaste: true,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 16 }
            }}
            className="absolute inset-0"
          />
        </CardContent>
      </Card>
    </div>
  );
}
