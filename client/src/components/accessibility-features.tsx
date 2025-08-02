import { memo, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";  
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Eye, Volume2, MousePointer, Keyboard } from "lucide-react";

interface AccessibilitySettings {
  fontSize: number;
  highContrast: boolean;
  reducedMotion: boolean;
  screenReaderMode: boolean;
  focusVisible: boolean;
}

const AccessibilityFeatures = memo(() => {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    fontSize: 16,
    highContrast: false,
    reducedMotion: false,
    screenReaderMode: false,
    focusVisible: true,
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load saved settings from localStorage
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.warn('Failed to load accessibility settings');
      }
    }
  }, []);

  useEffect(() => {
    // Apply settings to document
    const root = document.documentElement;
    
    // Font size
    root.style.setProperty('--base-font-size', `${settings.fontSize}px`);
    
    // High contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Reduced motion
    if (settings.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    
    // Focus visible
    if (settings.focusVisible) {
      root.classList.add('focus-visible');
    } else {
      root.classList.remove('focus-visible');
    }

    // Save settings
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <>
      {/* Accessibility Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg"
        aria-label="Open accessibility settings"
        title="Accessibility Settings"
      >
        <Eye className="h-5 w-5" />
      </Button>

      {/* Accessibility Panel */}
      {isOpen && (
        <Card className="fixed bottom-20 right-4 z-40 w-80 bg-gray-800 border-gray-700 shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-orange-400 flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Accessibility Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Font Size */}
            <div className="space-y-2">
              <Label htmlFor="font-size" className="flex items-center gap-2 text-gray-300">
                <Volume2 className="h-4 w-4" />
                Font Size: {settings.fontSize}px
              </Label>
              <Slider
                id="font-size"
                min={12}
                max={24}
                step={1}
                value={[settings.fontSize]}
                onValueChange={([value]) => updateSetting('fontSize', value)}
                className="w-full"
              />
            </div>

            {/* High Contrast */}
            <div className="flex items-center justify-between">
              <Label htmlFor="high-contrast" className="flex items-center gap-2 text-gray-300">
                <Eye className="h-4 w-4" />
                High Contrast
              </Label>
              <Switch
                id="high-contrast"
                checked={settings.highContrast}
                onCheckedChange={(checked) => updateSetting('highContrast', checked)}
              />
            </div>

            {/* Reduced Motion */}
            <div className="flex items-center justify-between">
              <Label htmlFor="reduced-motion" className="flex items-center gap-2 text-gray-300">
                <MousePointer className="h-4 w-4" />
                Reduce Motion
              </Label>
              <Switch
                id="reduced-motion"
                checked={settings.reducedMotion}
                onCheckedChange={(checked) => updateSetting('reducedMotion', checked)}
              />
            </div>

            {/* Focus Visible */}
            <div className="flex items-center justify-between">
              <Label htmlFor="focus-visible" className="flex items-center gap-2 text-gray-300">
                <Keyboard className="h-4 w-4" />
                Enhanced Focus
              </Label>
              <Switch
                id="focus-visible"
                checked={settings.focusVisible}
                onCheckedChange={(checked) => updateSetting('focusVisible', checked)}
              />
            </div>

            {/* Screen Reader Mode */}
            <div className="flex items-center justify-between">
              <Label htmlFor="screen-reader" className="flex items-center gap-2 text-gray-300">
                <Volume2 className="h-4 w-4" />
                Screen Reader Mode
              </Label>
              <Switch
                id="screen-reader"
                checked={settings.screenReaderMode}
                onCheckedChange={(checked) => updateSetting('screenReaderMode', checked)}
              />
            </div>

            <div className="pt-3 border-t border-gray-700">
              <Button
                onClick={() => setIsOpen(false)}
                variant="outline"
                size="sm"
                className="w-full"
              >
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Accessibility Styles */}
      <style jsx global>{`
        :root {
          --base-font-size: ${settings.fontSize}px;
        }
        
        .high-contrast {
          --bg-primary: #000000;
          --bg-secondary: #111111;
          --text-primary: #ffffff;
          --text-secondary: #cccccc;
          --accent: #ffff00;
          --border: #ffffff;
        }
        
        .reduce-motion * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
        
        .focus-visible *:focus {
          outline: 3px solid #fb923c !important;
          outline-offset: 2px !important;
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
});

AccessibilityFeatures.displayName = "AccessibilityFeatures";
export default AccessibilityFeatures;