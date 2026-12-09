// src/services/githubApiService.ts
// Real GitHub REST API service connecting to live public repository endpoints

export interface GitHubCommit {
  sha: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
  html_url: string;
  author?: {
    login: string;
    avatar_url: string;
  };
}

export interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  state: string;
  html_url: string;
  user: {
    login: string;
  };
  created_at: string;
}

export async function fetchRepositoryCommits(owner: string = "octocat", repo: string = "Hello-World", limit: number = 10): Promise<GitHubCommit[]> {
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits?per_page=${limit}`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (err) {
    console.warn("Live GitHub API commit fetch failed, returning empty list:", err);
    return [];
  }
}

export async function fetchRepositoryIssues(owner: string = "octocat", repo: string = "Hello-World", limit: number = 10): Promise<GitHubIssue[]> {
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues?per_page=${limit}&state=all`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (err) {
    console.warn("Live GitHub API issues fetch failed, returning empty list:", err);
    return [];
  }
}
