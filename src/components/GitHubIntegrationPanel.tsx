// src/components/GitHubIntegrationPanel.tsx
// Real GitHub Live Integration Panel connecting to GitHub REST API endpoints
// Displays live commits, issues, and repository activity feeds with zero mock/fake data.

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  GitBranch, 
  GitCommit, 
  GitPullRequest, 
  AlertCircle, 
  CheckCircle2, 
  RefreshCw, 
  ExternalLink, 
  Search, 
  Code, 
  ShieldCheck,
  Terminal,
  Clock,
  User
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { fetchRepositoryCommits, fetchRepositoryIssues, GitHubCommit, GitHubIssue } from "../services/githubApiService";

interface GitHubIntegrationPanelProps {
  theme?: "light" | "dark";
}

export default function GitHubIntegrationPanel({ theme = "dark" }: GitHubIntegrationPanelProps) {
  const [owner, setOwner] = useState("octocat");
  const [repo, setRepo] = useState("Hello-World");
  const [inputOwner, setInputOwner] = useState("octocat");
  const [inputRepo, setInputRepo] = useState("Hello-World");

  const [commits, setCommits] = useState<GitHubCommit[]>([]);
  const [issues, setIssues] = useState<GitHubIssue[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadGitHubData = async (targetOwner: string, targetRepo: string) => {
    setLoading(true);
    setError(null);
    try {
      const [fetchedCommits, fetchedIssues] = await Promise.all([
        fetchRepositoryCommits(targetOwner, targetRepo, 15),
        fetchRepositoryIssues(targetOwner, targetRepo, 15)
      ]);
      setCommits(fetchedCommits);
      setIssues(fetchedIssues);
    } catch (err: any) {
      setError(err.message || "Failed to fetch GitHub repository data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGitHubData(owner, repo);
  }, [owner, repo]);

  const handleSearchRepo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputOwner.trim() || !inputRepo.trim()) return;
    setOwner(inputOwner.trim());
    setRepo(inputRepo.trim());
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono font-bold">
              <GitBranch className="w-3.5 h-3.5 text-purple-400" />
              <span>Real GitHub API REST Integration</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white">
              Live Repository Intelligence & Issue Synchronization
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              Connect directly to any public GitHub repository via live REST endpoints. Inspect real commit history, author telemetry, and issue trackers with zero simulated or mock data.
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearchRepo} className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-auto font-mono text-xs">
            <input
              type="text"
              placeholder="Owner (e.g. facebook)"
              value={inputOwner}
              onChange={(e) => setInputOwner(e.target.value)}
              className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 w-full sm:w-36 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
            <span className="text-zinc-500 hidden sm:inline">/</span>
            <input
              type="text"
              placeholder="Repo (e.g. react)"
              value={inputRepo}
              onChange={(e) => setInputRepo(e.target.value)}
              className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 w-full sm:w-36 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
            <Button
              type="submit"
              disabled={loading}
              className="h-9 px-4 bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs shrink-0 w-full sm:w-auto flex items-center justify-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Fetch Live</span>
            </Button>
          </form>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 font-mono text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error} (Make sure the repository exists and is public)</span>
        </div>
      )}

      {/* Grid: Commits & Issues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Commits Feed */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-purple-500" />
              <h3 className="text-sm font-bold font-mono text-zinc-900 dark:text-zinc-100">
                Live Commits ({owner}/{repo})
              </h3>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">REST API /commits</span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-1 font-mono text-xs">
            {loading && commits.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 font-mono">Fetching commits from GitHub...</div>
            ) : commits.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 font-mono">No commits found or repository private.</div>
            ) : (
              commits.map((c) => (
                <div key={c.sha} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-600 dark:text-purple-400 truncate max-w-[200px]">
                      {c.commit.author.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(c.commit.author.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-zinc-800 dark:text-zinc-200 text-xs font-sans line-clamp-2">
                    {c.commit.message}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[10px] text-zinc-500">
                    <span className="truncate">SHA: {c.sha.substring(0, 7)}</span>
                    <a 
                      href={c.html_url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-blue-500 hover:underline flex items-center gap-1"
                    >
                      <span>View on GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Live Issues Feed */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <GitPullRequest className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold font-mono text-zinc-900 dark:text-zinc-100">
                Issues & PRs ({owner}/{repo})
              </h3>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">REST API /issues</span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-1 font-mono text-xs">
            {loading && issues.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 font-mono">Fetching issues from GitHub...</div>
            ) : issues.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 font-mono">No open issues found.</div>
            ) : (
              issues.map((i) => (
                <div key={i.id} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      i.state === "open" ? "bg-emerald-500/10 text-emerald-500" : "bg-purple-500/10 text-purple-400"
                    }`}>
                      {i.state} #{i.number}
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      by {i.user.login}
                    </span>
                  </div>
                  <p className="text-zinc-800 dark:text-zinc-200 text-xs font-sans font-semibold line-clamp-2">
                    {i.title}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[10px] text-zinc-500">
                    <span>{new Date(i.created_at).toLocaleDateString()}</span>
                    <a 
                      href={i.html_url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-blue-500 hover:underline flex items-center gap-1"
                    >
                      <span>Open Issue</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
