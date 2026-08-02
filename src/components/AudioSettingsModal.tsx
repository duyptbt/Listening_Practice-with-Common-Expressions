import React, { useState, useEffect } from 'react';
import { TTSSettings } from '../types';
import { ttsService } from '../services/ttsService';
import { X, Volume2, Settings, Check, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AudioSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TTSSettings;
  onSaveSettings: (newSettings: TTSSettings) => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings
}) => {
  const { t } = useLanguage();
  const [localSettings, setLocalSettings] = useState<TTSSettings>(settings);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    setLocalSettings(settings);
    const availableVoices = ttsService.getAvailableVoices();
    setVoices(availableVoices);
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const handleTestDialogue = () => {
    setIsTesting(true);
    ttsService.speak(
      "— What are you doing?\n— I'm making cakes for 20, but I think I'll need some more flour.",
      localSettings,
      () => setIsTesting(true),
      () => setIsTesting(false),
      () => setIsTesting(false)
    );
  };

  const handleSave = () => {
    onSaveSettings(localSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl border-4 border-yellow-400 w-full max-w-md overflow-hidden animate-fadeIn">
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-indigo-400" />
            <h3 className="text-base font-black uppercase tracking-wider">{t.audioModalTitle}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs text-slate-700">
          {/* Speaker 1 Voice Selector */}
          <div>
            <label className="block font-black text-slate-900 mb-1.5 uppercase tracking-wider">
              {t.selectVoiceLabel}
            </label>
            <select
              value={localSettings.voiceURI || ''}
              onChange={(e) => setLocalSettings({ ...localSettings, voiceURI: e.target.value || null })}
              className="w-full text-xs font-bold border-2 border-slate-200 rounded-2xl p-3 bg-slate-50 focus:outline-none focus:border-indigo-500"
            >
              <option value="">{t.defaultVoice}</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          {/* Speaker 2 Voice Selector (Dialogue) */}
          <div>
            <label className="block font-black text-slate-900 mb-1.5 uppercase tracking-wider flex items-center space-x-1.5">
              <Users className="h-3.5 w-3.5 text-indigo-600 inline" />
              <span>{t.selectVoice2Label}</span>
            </label>
            <select
              value={localSettings.voice2URI || ''}
              onChange={(e) => setLocalSettings({ ...localSettings, voice2URI: e.target.value || null })}
              className="w-full text-xs font-bold border-2 border-slate-200 rounded-2xl p-3 bg-slate-50 focus:outline-none focus:border-indigo-500"
            >
              <option value="">{t.defaultVoice2}</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          {/* Speech Speed Rate */}
          <div>
            <div className="flex justify-between font-black text-slate-900 mb-1.5 uppercase tracking-wider">
              <span>{t.speechSpeedLabel}</span>
              <span className="text-indigo-600 font-mono text-sm">{localSettings.rate}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={localSettings.rate}
              onChange={(e) => setLocalSettings({ ...localSettings, rate: parseFloat(e.target.value) })}
              className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-1 uppercase">
              <span>0.5x {t.slow}</span>
              <span>1.0x {t.normal}</span>
              <span>1.5x {t.fast}</span>
            </div>
          </div>

          {/* Test Dialogue Button */}
          <div className="pt-2">
            <button
              onClick={handleTestDialogue}
              className={`w-full py-3 rounded-2xl border-2 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
                isTesting
                  ? 'bg-amber-50 border-amber-400 text-amber-800 ring-4 ring-amber-200 animate-pulse'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
              }`}
            >
              <Volume2 className="h-4 w-4" />
              <span>{isTesting ? t.playingTestVoice : t.testDialogueBtn}</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-50 p-4 border-t-2 border-slate-100 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl border-2 border-slate-200 text-slate-700 font-black uppercase tracking-wider hover:bg-slate-100 text-xs"
          >
            {t.cancel}
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-wider text-xs shadow-md flex items-center space-x-1.5"
          >
            <Check className="h-4 w-4" />
            <span>{t.saveSettings}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
