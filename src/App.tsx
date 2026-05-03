/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from "react";
import { 
  CheckCircle2, 
  Circle, 
  LayoutDashboard, 
  Zap, 
  Target, 
  Trophy, 
  ChevronRight,
  TrendingUp,
  BarChart3,
  Search,
  Sun,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ROADMAP_DATA, type Phase, type Topic } from "./data";

const STORAGE_KEY = "a2z-pulse-progress";

export default function App() {
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});
  const [activePhase, setActivePhase] = useState<string | null>("phase-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("a2z-pulse-theme");
    return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("a2z-pulse-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("a2z-pulse-theme", "light");
    }
  }, [isDarkMode]);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setCompletedTopics(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedTopics));
  }, [completedTopics]);

  const toggleTopic = (id: string) => {
    setCompletedTopics(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const completePhase = (phaseId: string) => {
    const phase = ROADMAP_DATA.find(p => p.id === phaseId);
    if (!phase) return;
    
    setCompletedTopics(prev => {
      const next = { ...prev };
      phase.topics.forEach(t => next[t.id] = true);
      return next;
    });
  };

  const resetAll = () => {
    if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
      setCompletedTopics({});
    }
  };

  const stats = useMemo(() => {
    let totalProblems = 0;
    let solvedProblems = 0;
    let totalTopics = 0;
    let solvedTopics = 0;

    const phaseStats = ROADMAP_DATA.map(phase => {
      let phaseTotal = 0;
      let phaseSolved = 0;
      phase.topics.forEach(t => {
        phaseTotal += t.problemCount;
        if (completedTopics[t.id]) {
          phaseSolved += t.problemCount;
          solvedTopics++;
        }
        totalTopics++;
      });
      totalProblems += phaseTotal;
      solvedProblems += phaseSolved;
      return { id: phase.id, total: phaseTotal, solved: phaseSolved };
    });

    return {
      totalProblems,
      solvedProblems,
      totalTopics,
      solvedTopics,
      phaseStats,
      percentage: totalProblems > 0 ? Math.round((solvedProblems / totalProblems) * 100) : 0
    };
  }, [completedTopics]);

  const filteredPhases = useMemo(() => {
    if (!searchQuery) return ROADMAP_DATA;
    return ROADMAP_DATA.map(phase => ({
      ...phase,
      topics: phase.topics.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(phase => phase.topics.length > 0);
  }, [searchQuery]);

  return (
    <div className="min-h-screen technical-grid pb-20 selection:bg-accent selection:text-white">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 bg-[var(--card-bg)] backdrop-blur-xl border-b border-[var(--card-border)] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[var(--text-main)] rounded-xl flex items-center justify-center text-[var(--bg-main)]">
              <TrendingUp size={20} />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight leading-none">A2Z Pulse</h1>
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-50">Engineering Roadmap v1.0</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center bg-black/5 dark:bg-white/5 rounded-full px-4 py-2 gap-2 border border-[var(--card-border)] focus-within:border-accent group transition-all">
            <Search size={16} className="opacity-40 group-focus-within:text-accent group-focus-within:opacity-100" />
            <input 
              type="text" 
              placeholder="Filter topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-48 font-medium"
            />
          </div>

          <div className="flex items-center gap-4 lg:gap-8">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-1">Global Progress</p>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tabular-nums">{stats.percentage}%</span>
                <div className="w-24 h-1.5 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.percentage}%` }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 border border-[var(--card-border)] hover:border-accent hover:text-accent transition-all duration-300"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isDarkMode ? "dark" : "light"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sidebar Stats */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card p-8 flex flex-col gap-6 sticky top-28">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-xl">Overview</h2>
              <BarChart3 className="opacity-20" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--card-bg)] rounded-xl p-4 border border-[var(--card-border)] shadow-sm">
                <p className="text-xs font-mono uppercase tracking-wider opacity-50 mb-1">Solved</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold tabular-nums">{stats.solvedProblems}</span>
                  <span className="text-xs opacity-50">/ {stats.totalProblems}</span>
                </div>
              </div>
              <div className="bg-[var(--card-bg)] rounded-xl p-4 border border-[var(--card-border)] shadow-sm">
                <p className="text-xs font-mono uppercase tracking-wider opacity-50 mb-1">Topics</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold tabular-nums">{stats.solvedTopics}</span>
                  <span className="text-xs opacity-50">/ {stats.totalTopics}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-black/5 rounded-xl border border-black/5">
              <p className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3 text-center">Difficulty Distribution</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Easy</span>
                  <span className="font-mono">152 Problems</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> Medium</span>
                  <span className="font-mono">186 Problems</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400" /> Hard</span>
                  <span className="font-mono">136 Problems</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-black/5">
              {stats.phaseStats.map((phaseStat, index) => {
                const phaseProgress = phaseStat.total > 0 ? Math.round((phaseStat.solved / phaseStat.total) * 100) : 0;
                return (
                  <div key={phaseStat.id} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <p className="text-xs font-semibold">Phase {index + 1}</p>
                      <p className="text-[10px] font-mono opacity-50">{phaseStat.solved}/{phaseStat.total}</p>
                    </div>
                    <div className="h-1 bg-black/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${phaseProgress}%` }}
                        className={`h-full ${index === 0 ? 'bg-blue-400' : index === 1 ? 'bg-purple-400' : 'bg-emerald-400'}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 p-4 bg-accent/5 rounded-xl border border-accent/10">
              <div className="flex gap-3">
                <Zap className="text-accent shrink-0" size={18} />
                <p className="text-xs leading-relaxed opacity-70 italic">
                  Companies like Google value engineers who understand system reliability. Treat every problem as a scale exercise.
                </p>
              </div>
            </div>

            <button 
              onClick={resetAll}
              className="mt-2 w-full py-2 text-[10px] font-mono uppercase tracking-widest opacity-30 hover:opacity-100 hover:text-red-500 transition-all"
            >
              Reset Data Pulse
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Deployment Roadmap</h2>
            <p className="text-[var(--text-main)] opacity-60 max-w-2xl leading-relaxed">
              Systematic mastery of Data Structures and Algorithms. Don't just finish; execute strategically with depth and pattern recognition.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            <AnimatePresence mode="wait">
              {filteredPhases.map((phase, phaseIndex) => (
                <motion.section 
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: phaseIndex * 0.1 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => setActivePhase(phase.id)}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--card-border)] shadow-sm transition-all group-hover:scale-105 ${activePhase === phase.id ? 'bg-[var(--text-main)] text-[var(--bg-main)]' : 'bg-[var(--card-bg)] text-[var(--text-main)] opacity-40'}`}>
                        <Target size={18} />
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg transition-colors ${activePhase === phase.id ? 'text-[var(--text-main)]' : 'text-[var(--text-main)] opacity-40'}`}>
                          {phase.title}
                        </h3>
                        <p className="text-xs opacity-50">{phase.description}</p>
                      </div>
                    </div>
                    {activePhase === phase.id && (
                      <button 
                        onClick={() => completePhase(phase.id)}
                        className="text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-lg border border-black/10 hover:bg-black hover:text-white transition-all whitespace-nowrap"
                      >
                        Mark Phase Done
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {phase.topics.map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => toggleTopic(topic.id)}
                        className={`group p-5 rounded-2xl border text-left transition-all duration-300 transform active:scale-[0.98] ${
                          completedTopics[topic.id] 
                            ? 'bg-[var(--card-bg)] border-success/30 shadow-sm' 
                            : 'bg-[var(--card-bg)] border-[var(--card-border)] hover:border-accent/40 shadow-none'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className={`p-2 rounded-lg transition-colors ${completedTopics[topic.id] ? 'bg-success/10 text-success' : 'bg-black/5 text-black/40'}`}>
                            {completedTopics[topic.id] ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                          </div>
                          <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 font-bold">
                            {topic.problemCount} Problems
                          </p>
                        </div>
                        <h4 className={`font-bold mb-1 transition-colors ${completedTopics[topic.id] ? 'text-[var(--text-main)]' : 'text-[var(--text-main)] opacity-70 group-hover:opacity-100'}`}>
                          {topic.title}
                        </h4>
                        <div className="flex items-center gap-2 group-hover:gap-3 transition-all mt-3">
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${completedTopics[topic.id] ? 'text-success' : 'text-accent opacity-0 group-hover:opacity-100'}`}>
                            {completedTopics[topic.id] ? 'Verified' : 'Ready to Start'}
                          </span>
                          <ChevronRight size={10} className={`transition-opacity ${completedTopics[topic.id] ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`} />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.section>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Floating Trophy Indicator */}
      <motion.div 
        layout
        className="fixed bottom-8 right-8 z-50 bg-[var(--text-main)] text-[var(--bg-main)] p-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-[var(--card-border)]"
      >
        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white rotate-3">
          <Trophy size={20} />
        </div>
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest opacity-50">Pulse Momentum</p>
          <p className="font-bold text-sm tracking-tight">{stats.solvedProblems} Concepts Secured</p>
        </div>
      </motion.div>
    </div>
  );
}
