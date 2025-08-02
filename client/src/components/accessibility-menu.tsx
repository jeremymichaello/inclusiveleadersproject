import { useState } from "react";
import { Settings, Eye, Type, Contrast, Volume2, KeyboardIcon, Palette, MousePointer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface AccessibilityMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccessibilityMenu({ isOpen, onClose }: AccessibilityMenuProps) {
  const [fontSize, setFontSize] = useState([16]);
  const [contrast, setContrast] = useState("normal");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [screenReader, setScreenReader] = useState(false);
  const [focusIndicators, setFocusIndicators] = useState(true);
  const [colorBlindMode, setColorBlindMode] = useState("none");
  const [keyboardNav, setKeyboardNav] = useState(true);
  const [audioDescriptions, setAudioDescriptions] = useState(false);

  const applyFontSize = (size: number) => {
    document.documentElement.style.fontSize = `${size}px`;
  };

  const applyContrast = (mode: string) => {
    const body = document.body;
    body.classList.remove('high-contrast', 'low-contrast');
    if (mode !== 'normal') {
      body.classList.add(`${mode}-contrast`);
    }
  };

  const applyReducedMotion = (enabled: boolean) => {
    document.documentElement.style.setProperty(
      '--animation-duration', 
      enabled ? '0s' : '0.3s'
    );
  };

  const applyColorBlindMode = (mode: string) => {
    const body = document.body;
    body.classList.remove('deuteranopia', 'protanopia', 'tritanopia');
    if (mode !== 'none') {
      body.classList.add(mode);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-900 border-gray-700">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-orange-400 flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Accessibility Settings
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
          {/* Vision Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-300 mb-4 flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Vision & Display
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label className="text-gray-400 mb-2 block">Font Size</Label>
                <div className="space-y-2">
                  <Slider
                    value={fontSize}
                    onValueChange={(value) => {
                      setFontSize(value);
                      applyFontSize(value[0]);
                    }}
                    max={24}
                    min={12}
                    step={1}
                    className="flex-1"
                  />
                  <div className="text-sm text-gray-400">Current: {fontSize[0]}px</div>
                </div>
              </div>

              <div>
                <Label className="text-gray-400 mb-2 block">Contrast Mode</Label>
                <Select value={contrast} onValueChange={(value) => {
                  setContrast(value);
                  applyContrast(value);
                }}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High Contrast</SelectItem>
                    <SelectItem value="low">Low Contrast</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-gray-400 mb-2 block">Color Blind Support</Label>
                <Select value={colorBlindMode} onValueChange={(value) => {
                  setColorBlindMode(value);
                  applyColorBlindMode(value);
                }}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="deuteranopia">Deuteranopia</SelectItem>
                    <SelectItem value="protanopia">Protanopia</SelectItem>
                    <SelectItem value="tritanopia">Tritanopia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* Motion & Animation */}
          <div>
            <h3 className="text-lg font-medium text-gray-300 mb-4 flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Motion & Animation
            </h3>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="reducedMotion" className="text-gray-400">
                Reduce Motion
                <p className="text-xs text-gray-500 mt-1">Minimizes animations and transitions</p>
              </Label>
              <Switch
                id="reducedMotion"
                checked={reducedMotion}
                onCheckedChange={(checked) => {
                  setReducedMotion(checked);
                  applyReducedMotion(checked);
                }}
              />
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* Navigation & Input */}
          <div>
            <h3 className="text-lg font-medium text-gray-300 mb-4 flex items-center gap-2">
              <KeyboardIcon className="h-4 w-4" />
              Navigation & Input
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="keyboardNav" className="text-gray-400">
                  Enhanced Keyboard Navigation
                  <p className="text-xs text-gray-500 mt-1">Improved tab order and shortcuts</p>
                </Label>
                <Switch
                  id="keyboardNav"
                  checked={keyboardNav}
                  onCheckedChange={setKeyboardNav}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="focusIndicators" className="text-gray-400">
                  Enhanced Focus Indicators
                  <p className="text-xs text-gray-500 mt-1">More visible focus outlines</p>
                </Label>
                <Switch
                  id="focusIndicators"
                  checked={focusIndicators}
                  onCheckedChange={setFocusIndicators}
                />
              </div>
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* Screen Reader & Audio */}
          <div>
            <h3 className="text-lg font-medium text-gray-300 mb-4 flex items-center gap-2">
              <Volume2 className="h-4 w-4" />
              Screen Reader & Audio
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="screenReader" className="text-gray-400">
                  Screen Reader Optimization
                  <p className="text-xs text-gray-500 mt-1">Enhanced ARIA labels and descriptions</p>
                </Label>
                <Switch
                  id="screenReader"
                  checked={screenReader}
                  onCheckedChange={setScreenReader}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="audioDescriptions" className="text-gray-400">
                  Audio Descriptions
                  <p className="text-xs text-gray-500 mt-1">Audio descriptions for visual content</p>
                </Label>
                <Switch
                  id="audioDescriptions"
                  checked={audioDescriptions}
                  onCheckedChange={setAudioDescriptions}
                />
              </div>
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="text-gray-300 border-gray-600 hover:bg-gray-700"
              onClick={() => {
                // Reset all settings to defaults
                setFontSize([16]);
                setContrast("normal");
                setReducedMotion(false);
                setScreenReader(false);
                setFocusIndicators(true);
                setColorBlindMode("none");
                setKeyboardNav(true);
                setAudioDescriptions(false);
                
                // Apply defaults
                applyFontSize(16);
                applyContrast("normal");
                applyReducedMotion(false);
                applyColorBlindMode("none");
              }}
            >
              Reset to Defaults
            </Button>
            
            <Button
              className="themed-btn"
              onClick={onClose}
            >
              Apply Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}