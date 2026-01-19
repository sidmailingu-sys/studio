'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Settings } from 'lucide-react';

const API_KEY_STORAGE_KEY = 'anusmarak-api-key';

export function SettingsDialog() {
  const [apiKey, setApiKey] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const storedApiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    if (storedApiKey) {
      setApiKey(storedApiKey);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(API_KEY_STORAGE_KEY, apiKey);
    toast({
      title: 'Success!',
      description: 'API Key has been saved to your browser.',
    });
    console.log('New API Key saved to localStorage:', apiKey);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="glass-card rounded-full border-white/5 h-auto px-6 py-3 text-gray-300 hover:text-white">
            <Settings className="h-4 w-4 mr-2" />
            <span className="text-xs font-semibold tracking-wide">SETTINGS</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] glass-card border-white/10">
        <DialogHeader>
          <DialogTitle className="text-white/90">API Key Configuration</DialogTitle>
          <DialogDescription className="text-gray-400">
            If your API key has expired, you can enter a new one below. It will be saved securely in your browser.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="api-key" className="text-right text-gray-400">
              API Key
            </Label>
            <Input
              id="api-key"
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="col-span-3 bg-black/20 border-white/10"
              placeholder="Enter your API key"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary/90">Save API Key</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
