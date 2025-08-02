import { useState } from "react";
import { Share2, Twitter, Facebook, Linkedin, Instagram, Copy, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface SocialMediaShareProps {
  moduleTitle: string;
  unitName: string;
  teamName?: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function SocialMediaShare({ 
  moduleTitle, 
  unitName, 
  teamName = "Our Team",
  isOpen, 
  onClose 
}: SocialMediaShareProps) {
  const { toast } = useToast();
  const [customMessage, setCustomMessage] = useState(
    `🎉 Just completed "${moduleTitle}" in the ${unitName} unit of our Inclusive Leadership journey! Proud of what ${teamName} accomplished together. #InclusiveLeadership #TeamWork #LearningTogether`
  );
  const [copied, setCopied] = useState(false);

  const shareUrl = window.location.origin;
  const encodedMessage = encodeURIComponent(customMessage);
  const encodedUrl = encodeURIComponent(shareUrl);

  const socialPlatforms = [
    {
      name: "Twitter",
      icon: Twitter,
      color: "text-blue-400",
      url: `https://twitter.com/intent/tweet?text=${encodedMessage}&url=${encodedUrl}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "text-blue-600",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&summary=${encodedMessage}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "text-blue-500",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedMessage}`,
    },
    {
      name: "Instagram",
      icon: Instagram,
      color: "text-pink-500",
      url: "#",
      note: "Copy text to share on Instagram Stories",
    },
  ];

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(customMessage);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Message copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the text manually",
        variant: "destructive",
      });
    }
  };

  const handleShare = (platform: typeof socialPlatforms[0]) => {
    if (platform.name === "Instagram") {
      copyToClipboard();
      return;
    }
    window.open(platform.url, '_blank', 'width=600,height=400');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-900 border-gray-700">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-orange-400 flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Share Your Achievement
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-orange-400"
            >
              ✕
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Achievement Summary */}
          <div className="bg-gradient-to-r from-orange-400/10 to-yellow-400/10 rounded-lg p-4 border border-orange-400/20">
            <h3 className="font-serif text-xl font-bold text-orange-400 mb-2">
              🎯 Module Completed!
            </h3>
            <p className="text-gray-300">
              <strong>{moduleTitle}</strong> • {unitName} Unit
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Team: {teamName}
            </p>
          </div>

          {/* Custom Message */}
          <div>
            <label className="text-gray-300 font-medium mb-2 block">
              Customize Your Message
            </label>
            <Textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="bg-gray-700 border-gray-600 text-gray-300 min-h-[100px]"
              placeholder="Share your learning journey..."
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-500">
                {customMessage.length}/280 characters
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                className="text-gray-400 border-gray-600 hover:bg-gray-700"
              >
                {copied ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy Text
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Social Media Platforms */}
          <div>
            <h4 className="text-gray-300 font-medium mb-4">Share On:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {socialPlatforms.map((platform) => (
                <Button
                  key={platform.name}
                  variant="outline"
                  onClick={() => handleShare(platform)}
                  className={`flex flex-col items-center gap-2 h-20 border-gray-600 hover:bg-gray-700 ${platform.color}`}
                >
                  <platform.icon className="h-6 w-6" />
                  <span className="text-xs text-gray-300">{platform.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <h4 className="text-orange-400 font-medium mb-2">💡 Sharing Tips</h4>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• Tag your team members to celebrate together</li>
              <li>• Use hashtags like #InclusiveLeadership #TeamLearning</li>
              <li>• Share specific insights or lessons learned</li>
              <li>• For Instagram: Copy the text and create a Story or Post</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 text-gray-300 border-gray-600 hover:bg-gray-700"
            >
              Maybe Later
            </Button>
            <Button
              onClick={copyToClipboard}
              className="flex-1 themed-btn"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy & Share
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}