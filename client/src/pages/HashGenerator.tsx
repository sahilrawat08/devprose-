import { useState, useEffect } from "react";
import { v4 as uuidv4, v1 as uuidv1 } from "uuid";
import CryptoJS from "crypto-js";
import { Copy, RefreshCw, Hash, FileKey2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export function HashGenerator() {
  const [inputText, setInputText] = useState("");
  const [hashes, setHashes] = useState({
    md5: "",
    sha1: "",
    sha256: "",
    sha512: "",
    base64: ""
  });

  const [uuids, setUuids] = useState({
    v4: "",
    v1: "",
  });

  useEffect(() => {
    generateUuids();
  }, []);

  useEffect(() => {
    if (!inputText) {
      setHashes({ md5: "", sha1: "", sha256: "", sha512: "", base64: "" });
      return;
    }
    setHashes({
      md5: CryptoJS.MD5(inputText).toString(),
      sha1: CryptoJS.SHA1(inputText).toString(),
      sha256: CryptoJS.SHA256(inputText).toString(),
      sha512: CryptoJS.SHA512(inputText).toString(),
      base64: CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(inputText))
    });
  }, [inputText]);

  const generateUuids = () => {
    setUuids({
      v4: uuidv4(),
      v1: uuidv1()
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    toast(`${label} copied to clipboard!`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Generators & Hashes</h1>
        <p className="text-muted-foreground mt-2">
          Generate secure UUIDs or compute cryptographic hashes and Base64 encodings instantly.
        </p>
      </div>

      <Tabs defaultValue="hash" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="hash" className="flex items-center gap-2">
            <Hash className="w-4 h-4" /> Text Hashes
          </TabsTrigger>
          <TabsTrigger value="uuid" className="flex items-center gap-2">
            <FileKey2 className="w-4 h-4" /> UUID Generator
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="hash" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Input Text</CardTitle>
              <CardDescription>Enter text to instantly generate cryptographic hashes.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Type or paste your text here..." 
                className="min-h-[120px] font-mono whitespace-pre-wrap"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: "MD5", value: hashes.md5 },
              { label: "SHA-1", value: hashes.sha1 },
              { label: "SHA-256", value: hashes.sha256 },
              { label: "SHA-512", value: hashes.sha512 },
              { label: "Base64", value: hashes.base64 },
            ].map((hash) => (
              <Card key={hash.label}>
                <CardHeader className="py-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{hash.label}</CardTitle>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => copyToClipboard(hash.value, hash.label)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="py-2 pb-4">
                  <div className="bg-muted px-3 py-2 rounded-md font-mono text-sm break-all min-h-[40px] flex items-center">
                    {hash.value || <span className="text-muted-foreground opacity-50">Waiting for input...</span>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="uuid" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>UUID Generator</CardTitle>
                <CardDescription>Generate random v4 and time-based v1 UUIDs.</CardDescription>
              </div>
              <Button onClick={generateUuids} className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Generate New
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>UUID v4 (Random)</Label>
                <div className="flex gap-2">
                  <Input readOnly value={uuids.v4} className="font-mono text-lg py-6" />
                  <Button size="icon" variant="secondary" className="h-auto px-4" onClick={() => copyToClipboard(uuids.v4, "UUID v4")}>
                    <Copy className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>UUID v1 (Time-based)</Label>
                <div className="flex gap-2">
                  <Input readOnly value={uuids.v1} className="font-mono text-lg py-6 text-muted-foreground" />
                  <Button size="icon" variant="outline" className="h-auto px-4" onClick={() => copyToClipboard(uuids.v1, "UUID v1")}>
                    <Copy className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
