// GitHub User Profile Interface
export interface GitHubUser {
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  name: string;
  company: string;
  blog: string;
  location: string;
  email: string;
  hireable: boolean;
  bio: string;
  twitter_username: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

// Repository Interface
export interface Repository {
  name: string;
  fullName: string;
  description: string;
  language: string;
  languageColor: string;
  isPublic: boolean;
  forkedFrom?: string;
  url?: string;
}

// Contribution Data Interface
export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface ContributionData {
  total: { [year: string]: number };
  contributions: ContributionDay[];
}

// Activity Item Interface
export interface ActivityItem {
  type: 'commit' | 'pull-request' | 'issue';
  repoName: string;
  count?: number;
  mergedCount?: number;
  openCount?: number;
}

// Achievement Interface
export interface Achievement {
  name: string;
  icon: string;
  count?: number;
}

// Organization Interface
export interface Organization {
  name: string;
  avatarUrl: string;
}
