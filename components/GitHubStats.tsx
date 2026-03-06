"use client";

import { useEffect, useState } from "react";
import { Github } from "lucide-react";

interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
  contributions?: number;
}

export default function GitHubStatsWidget() {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHubStats = async () => {
      try {
        const response = await fetch("https://api.github.com/users/aashishjain09");
        const data = await response.json();

        setStats({
          publicRepos: data.public_repos,
          followers: data.followers,
          following: data.following,
        });
      } catch (error) {
        console.error("Error fetching GitHub stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32 bg-white dark:bg-slate-800 rounded-lg">
        <div className="text-slate-600 dark:text-slate-400">Loading...</div>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-2 mb-4">
        <Github size={24} className="text-blue-600 dark:text-blue-400" />
        <h3 className="font-semibold text-slate-900 dark:text-white">GitHub Stats</h3>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {stats.publicRepos}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Repositories</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {stats.followers}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Followers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {stats.following}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Following</div>
        </div>
      </div>

      <a
        href="https://github.com/aashishjain09"
        target="_blank"
        rel="noopener noreferrer"
        className="block mt-4 text-center text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
      >
        View Profile →
      </a>
    </div>
  );
}
