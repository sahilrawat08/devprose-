import { useState, useMemo } from "react";
import { ShieldCheck, Server, KeySquare, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function JwtDecoder() {
  const [token, setToken] = useState("");

  const decoded = useMemo(() => {
    if (!token || typeof token !== "string") return null;
    const parts = token.trim().split('.');
    if (parts.length !== 3) return { error: "Invalid JWT format. Must have 3 parts separated by dots." };

    try {
      const header = JSON.parse(window.atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
      const payload = JSON.parse(window.atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
      const signature = parts[2];

      return { header, payload, signature, error: null };
    } catch (e) {
      return { error: "Failed to decode token. Ensure it is a valid Base64Url encoded JWT." };
    }
  }, [token]);

  const formatDate = (extTimestamp: number) => {
    if (!extTimestamp) return "N/A";
    const date = new Date(extTimestamp * 1000);
    const isExpired = date < new Date();
    return (
      <span className="flex items-center gap-1">
        {date.toLocaleString()}
        {isExpired ? (
          <span className="text-destructive text-xs font-semibold ml-2">(Expired)</span>
        ) : (
          <span className="text-green-500 text-xs font-semibold ml-2">(Valid)</span>
        )}
      </span>
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">JWT Decoder</h1>
        <p className="text-muted-foreground mt-2">
          Decode JSON Web Tokens to view their header, payload, and signature. Evaluated locally in your browser.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <KeySquare className="w-5 h-5" />
                Encoded Token
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="min-h-[300px] font-mono whitespace-pre-wrap break-all"
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {decoded?.error ? (
            <Card className="border-destructive/50 bg-destructive/10">
              <CardContent className="py-6 text-destructive text-sm text-center">
                {decoded.error}
              </CardContent>
            </Card>
          ) : !decoded ? (
            <Card className="bg-muted/30">
              <CardContent className="py-12 text-muted-foreground text-sm text-center flex flex-col items-center gap-2">
                <ShieldCheck className="w-8 h-8 opacity-50" />
                Paste a JWT to inspect its contents
              </CardContent>
            </Card>
          ) : (
            <>
              <Card className="border-red-500/20">
                <CardHeader className="py-3 bg-red-500/10 rounded-t-lg border-b border-red-500/20">
                  <CardTitle className="text-sm font-semibold text-red-600 dark:text-red-400">HEADER: Algorithm & Token Type</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <pre className="p-4 text-sm font-mono overflow-auto text-red-600 dark:text-red-400">
                    {JSON.stringify(decoded.header, null, 2)}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20">
                <CardHeader className="py-3 bg-purple-500/10 rounded-t-lg border-b border-purple-500/20">
                  <CardTitle className="text-sm font-semibold text-purple-600 dark:text-purple-400">PAYLOAD: Data</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <pre className="p-4 text-sm font-mono overflow-auto text-purple-600 dark:text-purple-400">
                    {JSON.stringify(decoded.payload, null, 2)}
                  </pre>
                  
                  {/* Extra info for standard claims */}
                  {(decoded.payload.exp || decoded.payload.iat) && (
                    <div className="px-4 py-3 bg-muted/50 border-t text-sm font-medium space-y-2">
                      {decoded.payload.iat && (
                        <div className="flex justify-between items-center text-muted-foreground">
                          <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Issued At (iat)</span>
                          <span>{formatDate(decoded.payload.iat)}</span>
                        </div>
                      )}
                      {decoded.payload.exp && (
                        <div className="flex justify-between items-center text-muted-foreground">
                          <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Expires At (exp)</span>
                          <span>{formatDate(decoded.payload.exp)}</span>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-blue-500/20">
                <CardHeader className="py-3 bg-blue-500/10 rounded-t-lg border-b border-blue-500/20">
                  <CardTitle className="text-sm font-semibold text-blue-600 dark:text-blue-400">SIGNATURE</CardTitle>
                </CardHeader>
                <CardContent className="p-4 overflow-auto">
                  <div className="font-mono text-sm break-all text-blue-600 dark:text-blue-400">
                    HMACSHA256(
                    <br />
                    &nbsp;&nbsp;base64UrlEncode(header) + "." +
                    <br />
                    &nbsp;&nbsp;base64UrlEncode(payload),
                    <br />
                    &nbsp;&nbsp;your-256-bit-secret
                    <br />
                    ) <br /><br />
                    {decoded.signature}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
