import { TTSSettings } from '../types';

class TTSService {
  private synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private isLoaded = false;
  private currentPlaybackSession = 0;

  constructor() {
    if (this.synth) {
      this.loadVoices();
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => {
          this.loadVoices();
        };
      }
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices().filter((v) => v.lang.startsWith('en'));
    this.isLoaded = true;
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (this.voices.length === 0 && this.synth) {
      this.loadVoices();
    }
    return this.voices;
  }

  public stop() {
    this.currentPlaybackSession++;
    if (this.synth) {
      this.synth.cancel();
    }
    this.currentUtterance = null;
  }

  public speak(
    text: string,
    settings: TTSSettings,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (err: unknown) => void
  ) {
    this.stop();

    if (!this.synth) {
      console.warn('SpeechSynthesis API not supported in this browser.');
      onStart?.();
      setTimeout(() => onEnd?.(), 1500);
      return;
    }

    // Split text into non-empty lines to check if it's a multi-speaker dialogue
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length > 1) {
      this.speakDialogue(lines, settings, onStart, onEnd, onError);
      return;
    }

    // Single line utterance
    const cleanText = text
      .replace(/^[—\-\u2013\u2014]\s*/, '')
      .replace(/^(Speaker\s*\d+|[AB]|Man|Woman):\s*/i, '')
      .replace(/—/g, '')
      .trim();

    const sessionId = this.currentPlaybackSession;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = settings.rate;
    utterance.pitch = settings.pitch;
    utterance.lang = 'en-US';

    const voices = this.getAvailableVoices();
    if (settings.voiceURI && voices.length > 0) {
      const selectedVoice = voices.find((v) => v.voiceURI === settings.voiceURI);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      }
    } else if (voices.length > 0) {
      const preferVoice =
        voices.find((v) => v.lang.includes('GB') || v.name.includes('UK') || v.name.includes('British')) ||
        voices.find((v) => v.lang.includes('US') || v.name.includes('US') || v.name.includes('Natural')) ||
        voices[0];

      if (preferVoice) {
        utterance.voice = preferVoice;
        utterance.lang = preferVoice.lang;
      }
    }

    utterance.onstart = () => {
      if (sessionId === this.currentPlaybackSession) {
        onStart?.();
      }
    };

    utterance.onend = () => {
      if (sessionId === this.currentPlaybackSession) {
        this.currentUtterance = null;
        onEnd?.();
      }
    };

    utterance.onerror = (event) => {
      const errType = (event as SpeechSynthesisErrorEvent)?.error;
      if (errType === 'canceled' || errType === 'interrupted') {
        return;
      }
      console.error('TTS Error:', event);
      if (sessionId === this.currentPlaybackSession) {
        this.currentUtterance = null;
        onError?.(event);
        onEnd?.();
      }
    };

    if (this.synth.paused) {
      this.synth.resume();
    }
    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  private speakDialogue(
    lines: string[],
    settings: TTSSettings,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (err: unknown) => void
  ) {
    const sessionId = this.currentPlaybackSession;
    const voices = this.getAvailableVoices();

    // Determine Speaker 1 Voice
    let voice1: SpeechSynthesisVoice | null = null;
    if (settings.voiceURI && voices.length > 0) {
      voice1 = voices.find((v) => v.voiceURI === settings.voiceURI) || null;
    }
    if (!voice1 && voices.length > 0) {
      voice1 =
        voices.find((v) => v.lang.includes('GB') || v.name.includes('UK') || v.name.includes('British')) ||
        voices.find((v) => v.lang.includes('US') || v.name.includes('US') || v.name.includes('Natural')) ||
        voices[0];
    }

    // Determine Speaker 2 Voice
    let voice2: SpeechSynthesisVoice | null = null;
    if (settings.voice2URI && voices.length > 0) {
      voice2 = voices.find((v) => v.voiceURI === settings.voice2URI) || null;
    }

    if (!voice2 && voices.length > 1) {
      const v1Name = (voice1?.name || '').toLowerCase();
      const isVoice1Female = v1Name.includes('female') || v1Name.includes('samantha') || v1Name.includes('victoria') || v1Name.includes('karen') || v1Name.includes('zira');

      voice2 =
        voices.find((v) => v.voiceURI !== voice1?.voiceURI && (
          (isVoice1Female && (v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('guy') || v.name.toLowerCase().includes('george') || v.name.toLowerCase().includes('daniel') || v.name.toLowerCase().includes('alex') || v.name.toLowerCase().includes('fred'))) ||
          (!isVoice1Female && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('samantha') || v.name.toLowerCase().includes('victoria') || v.name.toLowerCase().includes('karen') || v.name.toLowerCase().includes('zira')))
        )) ||
        voices.find((v) => v.voiceURI !== voice1?.voiceURI) ||
        null;
    }

    if (!voice2) {
      voice2 = voice1;
    }

    // Calculate pitches for distinct voices
    const pitch1 = settings.pitch;
    const isSameVoice = !voice1 || !voice2 || voice1.voiceURI === voice2.voiceURI;
    const pitch2 = isSameVoice
      ? (pitch1 >= 1.0 ? pitch1 * 0.78 : pitch1 * 1.25)
      : settings.pitch;

    const cleanLines = lines
      .map((rawLine) =>
        rawLine
          .replace(/^[—\-\u2013\u2014]\s*/, '')
          .replace(/^(Speaker\s*\d+|[AB]|Man|Woman|Person\s*\d+):\s*/i, '')
          .trim()
      )
      .filter(Boolean);

    if (cleanLines.length === 0) {
      onStart?.();
      onEnd?.();
      return;
    }

    const playLineAt = (index: number) => {
      if (sessionId !== this.currentPlaybackSession || !this.synth) return;

      if (index >= cleanLines.length) {
        this.currentUtterance = null;
        onEnd?.();
        return;
      }

      const cleanLine = cleanLines[index];
      const utterance = new SpeechSynthesisUtterance(cleanLine);
      utterance.rate = settings.rate;

      const isSpeaker1 = index % 2 === 0;
      const currentVoice = isSpeaker1 ? voice1 : voice2;
      const currentPitch = isSpeaker1 ? pitch1 : pitch2;

      if (currentVoice) {
        utterance.voice = currentVoice;
        utterance.lang = currentVoice.lang;
      } else {
        utterance.lang = 'en-US';
      }
      utterance.pitch = currentPitch;

      if (index === 0) {
        utterance.onstart = () => {
          if (sessionId === this.currentPlaybackSession) {
            onStart?.();
          }
        };
      }

      utterance.onend = () => {
        if (sessionId !== this.currentPlaybackSession) return;
        if (index < cleanLines.length - 1) {
          // Immediately schedule next speaker line with minimal gap (30ms) to eliminate browser queue delay
          setTimeout(() => {
            if (sessionId === this.currentPlaybackSession) {
              playLineAt(index + 1);
            }
          }, 30);
        } else {
          this.currentUtterance = null;
          onEnd?.();
        }
      };

      utterance.onerror = (event) => {
        const errType = (event as SpeechSynthesisErrorEvent)?.error;
        if (errType === 'canceled' || errType === 'interrupted') {
          return;
        }
        console.error('TTS Dialogue Error:', event);
        if (sessionId === this.currentPlaybackSession) {
          this.currentUtterance = null;
          onError?.(event);
          onEnd?.();
        }
      };

      if (this.synth.paused) {
        this.synth.resume();
      }
      this.currentUtterance = utterance;
      this.synth.speak(utterance);
    };

    playLineAt(0);
  }

  public isSpeaking(): boolean {
    return !!this.synth && this.synth.speaking;
  }
}

export const ttsService = new TTSService();
