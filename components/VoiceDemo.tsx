"use client";
import React, { useRef, useState } from 'react';
import { CalendarCheck, MessageSquare, Pause, Phone, Play } from 'lucide-react';
import lines from '../content/voice/sample-call.json';
import { SectionHeading } from './GridMarkers';
import { MagneticButton } from './MagneticButton';

const AUDIO = '/audio/make-echo-sample-call.mp3';
const SECONDS = 52; // Shown until the browser has read the real length.
const PANEL = 'min-w-0 rounded-2xl bg-[#181818] border border-white/12 p-5 sm:p-7';
const TAG = 'shrink-0 rounded-full px-3 py-1 text-xs font-semibold';
const RESULTS = [
  { icon: CalendarCheck, title: 'Appointment booked', text: 'Teeth cleaning for Sam, Tuesday at 10:30 am' },
  { icon: MessageSquare, title: 'Callback requested', text: 'Sam has a question about a sensitive tooth. The agent did not give dental advice.' },
];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function VoiceDemo() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(SECONDS);
  const [failed, setFailed] = useState(false);
  const active = time > 0 ? lines.findLastIndex((line) => line.at <= time + 0.05) : -1;

  async function play() {
    try { setFailed(false); await audio.current?.play(); } catch (error) {
      // Pausing before the sound has loaded also lands here, and is not a failure.
      if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true);
    }
  }
  function jump(to: number) {
    if (audio.current) audio.current.currentTime = to;
    setTime(to);
  }

  return <section id="live-demo" className="surface-carbon py-20 md:py-28 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <SectionHeading dark label="FREE DEMO" title="Press play." accent="Hear it take a call."
        description="Listen to Make Echo answer a question, book an appointment and arrange a callback for a sample dental clinic." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section aria-labelledby="sample-call" className={`${PANEL} lg:col-span-7`}>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div><h3 id="sample-call" className="font-display text-2xl font-semibold text-[#f2f2f2]">Hear a sample call</h3>
              <p className="mt-1 text-sm text-[#b0b0b0]">A caller books a teeth cleaning at Brightside Dental Clinic.</p></div>
            <span className={`${TAG} bg-white/10 text-[#f2f2f2]`}>Free</span>
          </div>

          <audio ref={audio} src={AUDIO} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onEnded={() => { setPlaying(false); jump(0); }} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => { if (Number.isFinite(e.currentTarget.duration)) setLength(e.currentTarget.duration); }} />
          <div className="flex items-center gap-4 rounded-xl bg-[#101010] border border-white/12 p-4">
            <button type="button" aria-label={playing ? 'Pause the sample call' : 'Play the sample call'} onClick={() => (playing ? audio.current?.pause() : play())}
              className="shrink-0 w-14 h-14 rounded-full bg-[#ff6320] text-[#111111] hover:bg-[#ff7438] flex items-center justify-center cursor-pointer">
              {playing ? <Pause aria-hidden="true" className="w-6 h-6" /> : <Play aria-hidden="true" className="w-6 h-6 ml-0.5" />}</button>
            <div className="min-w-0 flex-1">
              <input type="range" aria-label="Position in the call" aria-valuetext={`${clock(time)} of ${clock(length)}`} min={0} max={length} step={0.1} value={Math.min(time, length)}
                onChange={(e) => jump(Number(e.target.value))} className="block w-full accent-[#ff6320] cursor-pointer" />
              <div className="mt-1.5 flex justify-between text-xs tabular-nums text-[#a6a6a6]"><span>{clock(time)}</span><span>{clock(length)}</span></div>
            </div>
          </div>
          {failed && <p role="alert" className="mt-3 p-4 rounded-xl bg-red-950/60 border border-red-400/30 text-sm text-red-200">The recording could not be played. You can still read the call below.</p>}

          <h4 className="mt-7 mb-3 text-sm font-semibold text-[#f2f2f2]">What they say</h4>
          <ol className="space-y-1">{lines.map((line, i) => <li key={line.at}>
            <button type="button" aria-current={i === active ? 'true' : undefined} onClick={() => { jump(line.at); void play(); }}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm leading-relaxed transition-colors cursor-pointer hover:bg-white/[0.07] ${i === active ? 'bg-white/10 text-[#f2f2f2]' : 'text-[#c4c4c4]'}`}>
              <span className={`block text-xs ${line.role === 'agent' ? 'text-[#ff9a6b]' : 'text-[#a6a6a6]'}`}>{line.role === 'agent' ? 'Make Echo' : 'Caller'}</span>{line.text}</button></li>)}</ol>
          <p className="mt-5 text-xs leading-relaxed text-[#a6a6a6]">This is a scripted example. Both voices are AI-generated, and the clinic and the caller are made up.</p>
        </section>

        <div className="lg:col-span-5 space-y-6">
          <section aria-labelledby="call-result" className={PANEL}>
            <h3 id="call-result" className="font-display text-xl font-semibold text-[#f2f2f2] mb-4">What the clinic gets from this call</h3>
            <ul className="space-y-4">{RESULTS.map(({ icon: Icon, title, text }) => <li key={title} className="flex gap-3.5">
              <Icon aria-hidden="true" className="mt-0.5 w-5 h-5 shrink-0 text-[#ff6320]" />
              <div><b className="block text-sm font-semibold text-[#f2f2f2]">{title}</b><span className="text-sm leading-relaxed text-[#b8b8b8]">{text}</span></div></li>)}</ul>
            <p className="mt-5 pt-5 border-t border-white/10 flex gap-3 text-[13px] leading-relaxed text-[#a6a6a6]"><Phone aria-hidden="true" className="mt-0.5 w-4 h-4 shrink-0" />For your business, we agree which phone number, calendar and inbox it connects to.</p>
          </section>
          <section aria-labelledby="why-recording" className={PANEL}>
            <h3 id="why-recording" className="font-display text-xl font-semibold text-[#f2f2f2] mb-2">Why a recording?</h3>
            <p className="mb-6 text-sm leading-relaxed text-[#b8b8b8]">Every minute of a live call uses voice and AI services that we pay for. A recording lets everyone hear Make Echo for free, as often as they like.</p>
            <MagneticButton href="/contact?interest=Make%20Echo" size="lg">Ask about Make Echo</MagneticButton>
          </section>
        </div>
      </div>
    </div>
  </section>;
}
