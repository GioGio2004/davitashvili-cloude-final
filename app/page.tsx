'use client';

import React from 'react';
import { PlayCircle, Menu, Github, Twitter, Linkedin, CheckCircle2, Music } from 'lucide-react';
import ChatWidget from '@/components/ChatWidget';

export default function SmoothVideoPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500/30">

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 inset-x-0 z-50 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-blue-600 p-1.5 rounded-xl text-white shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
              <PlayCircle size={20} fill="currentColor" className="text-white/20" />
            </div>
            <span className="font-bold text-lg tracking-tight">Stream<span className="text-blue-600">Flow</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            {['Trending', 'Music', 'Artists', 'Pricing'].map((item) => (
              <a key={item} href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block text-sm font-medium hover:text-blue-600 px-4 py-2">Sign in</button>
            <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Start Listening
            </button>
            <button className="md:hidden p-2 text-slate-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="pt-32 pb-20 px-4">

        {/* Hero Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-200 dark:border-blue-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Now Playing
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
            Eminem - Shake That
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Experience music videos with our next-gen immersive player.
            Zero latency, high fidelity audio, and 100% responsive.
          </p>
        </div>

        {/* Video Container */}
        <div className="max-w-5xl mx-auto relative group">
          {/* Decorative Glow behind video */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-[2rem] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-1000"></div>

          <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl bg-black ring-1 ring-slate-900/10 dark:ring-white/10 aspect-video">
            {/* UPDATED: Using iframe for YouTube compatibility.
                Video ID: WrjwGPb0Hvw (Extracted from your link)
             */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/WrjwGPb0Hvw?autoplay=0&rel=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          {/* Floating 'Features' below video */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { title: "High Definition", desc: "Official music video quality." },
              { title: "Smart Buffer", desc: "Auto-adjusts based on bandwidth." },
              { title: "Surround Sound", desc: "Stereo audio enhancement enabled." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-10 w-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                  <Music size={20} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <span className="font-bold text-xl tracking-tight flex items-center gap-2">
                <PlayCircle size={24} className="text-blue-600" /> StreamFlow
              </span>
              <p className="mt-4 text-sm text-slate-500">
                Redefining the way the world watches video. Open source and free to use.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-900 dark:text-white">Platform</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600">Charts</a></li>
                <li><a href="#" className="hover:text-blue-600">New Releases</a></li>
                <li><a href="#" className="hover:text-blue-600">Premium</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-900 dark:text-white">Company</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600">About</a></li>
                <li><a href="#" className="hover:text-blue-600">Careers</a></li>
                <li><a href="#" className="hover:text-blue-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-900 dark:text-white">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">© 2024 StreamFlow Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <Github size={20} className="text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors" />
              <Twitter size={20} className="text-slate-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin size={20} className="text-slate-400 hover:text-blue-700 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}