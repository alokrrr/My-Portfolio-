import React, { useState } from 'react';
import { Play, Pause, RefreshCw } from 'lucide-react';

const AudioOverview = ({ profile }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voice, setVoice] = useState(null);

  const summary = `${profile.name}, ${profile.role}. Specialty: ${profile.specialty}. Based in ${profile.location}. Skills include ${profile.skills.join(', ')}. Currently open to internships and roles in Machine Learning and Data Analytics.`;

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Sorry — your browser does not support Speech Synthesis.');
      return;
    }

    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(summary);
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      const preferred = voices.find(v => v.lang.includes('en-US')) || voices[0];
      utter.voice = preferred;
      setVoice(preferred.name);
    }

    utter.rate = 1;
    utter.pitch = 1;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utter);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const refresh = () => speak();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
      <div>
        <h4 className="text-sm font-bold text-white">Audio Overview</h4>
        <p className="text-xs text-slate-400">Quick spoken summary of your profile</p>
        <p className="text-xs text-slate-500 mt-2">Voice: {voice || 'default'}</p>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {!isSpeaking ? (
          <button onClick={speak} className="px-3 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-white flex items-center gap-2">
            <Play size={16} /> Play
          </button>
        ) : (
          <button onClick={stop} className="px-3 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white flex items-center gap-2">
            <Pause size={16} /> Stop
          </button>
        )}

        <button onClick={refresh} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200 flex items-center gap-2">
          <RefreshCw size={16} /> Replay
        </button>
      </div>
    </div>
  );
};

export default AudioOverview;
