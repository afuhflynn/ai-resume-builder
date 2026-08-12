"use client";

import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check, Share2, Eye, QrCode } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface QRShareProps {
  resumeId: string;
  isPublic: boolean;
  viewCount?: number;
  title?: string;
  onTogglePublic?: (isPublic: boolean) => Promise<void>;
}

export function QRShare({ resumeId, isPublic, viewCount = 0, title, onTogglePublic }: QRShareProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/share/${resumeId}` : `/share/${resumeId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || "My Resume",
          text: "Check out my professional resume",
          url: shareUrl,
        });
      } catch (e) {
        // user cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Share2 className="h-4 w-4" />
            Public Sharing & QR
          </CardTitle>
          <CardDescription>
            Share your resume via public link, QR code – tracked views: {viewCount}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between bg-muted p-3 rounded-lg">
            <div>
              <div className="text-sm font-medium">Public link {isPublic ? "enabled" : "disabled"}</div>
              <div className="text-xs text-muted-foreground">{isPublic ? "Anyone with link can view" : "Only you can view"}</div>
            </div>
            <Button
              size="sm"
              variant={isPublic ? "default" : "outline"}
              onClick={() => onTogglePublic?.(!isPublic)}
            >
              {isPublic ? "Disable" : "Enable"}
            </Button>
          </div>

          {isPublic ? (
            <>
              <div className="flex gap-2">
                <Input value={shareUrl} readOnly className="font-mono text-xs" />
                <Button size="icon" variant="outline" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
                <Button size="icon" variant="outline" onClick={handleNativeShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border flex flex-col items-center justify-center">
                  <QRCodeSVG value={shareUrl} size={160} level="H" includeMargin />
                  <div className="text-[10px] text-muted-foreground mt-2 text-center break-all max-w-[160px]">{shareUrl}</div>
                </div>
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 rounded-lg border">
                    <div className="text-xs text-muted-foreground flex items-center gap-1"><Eye className="h-3 w-3" /> Views</div>
                    <div className="text-2xl font-bold">{viewCount}</div>
                    <div className="text-[11px] text-muted-foreground">Tracked via isPublic view count increment</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border">
                    <div className="text-xs font-medium flex items-center gap-1"><QrCode className="h-3 w-3" /> QR Tips</div>
                    <div className="text-[11px] text-muted-foreground mt-1">
                      • Add QR to portfolio site<br />
                      • Print on business card<br />
                      • Share in LinkedIn bio<br />
                      • Track engagement in dashboard
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-sm text-muted-foreground bg-amber-50 border border-amber-200 p-3 rounded-lg">
              Enable public sharing to get shareable link + QR code. Views will be tracked and saved to your resume analytics.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
