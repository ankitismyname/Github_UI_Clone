import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './components/header/header.component';
import { ProfileSidebarComponent } from './components/profile-sidebar/profile-sidebar.component';
import { ProfileTabsComponent } from './components/profile-tabs/profile-tabs.component';
import { ContributionGraphComponent } from './components/contribution-graph/contribution-graph.component';
import { PopularReposComponent } from './components/popular-repos/popular-repos.component';
import { ActivityOverviewComponent } from './components/activity-overview/activity-overview.component';
import { ContributionActivityComponent } from './components/contribution-activity/contribution-activity.component';
import { FooterComponent } from './components/footer/footer.component';
import { GithubService } from './services/github.service';
import { MockDataService } from './services/mock-data.service';
import { GitHubUser, Repository, ContributionDay, Achievement, Organization, ActivityItem } from './models/github.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    HeaderComponent,
    ProfileSidebarComponent,
    ProfileTabsComponent,
    ContributionGraphComponent,
    PopularReposComponent,
    ActivityOverviewComponent,
    ContributionActivityComponent,
    FooterComponent
  ],
  template: `
    <div class="app-container">
      <app-header></app-header>
      
      <main class="main-content">
        <div class="profile-layout">
          <app-profile-sidebar 
            [user]="user" 
            [achievements]="achievements"
            [organizations]="organizations">
          </app-profile-sidebar>
          
          <div class="content-area">
            <app-profile-tabs 
              [activeTab]="activeTab" 
              [repoCount]="user?.public_repos || 31"
              (tabChange)="onTabChange($event)">
            </app-profile-tabs>
            
            <!-- Overview Tab Content -->
            <div *ngIf="activeTab === 'overview'" class="tab-content">
              <app-popular-repos [repositories]="popularRepos"></app-popular-repos>
              
              <app-contribution-graph 
                [contributions]="contributions"
                [selectedYear]="selectedYear">
              </app-contribution-graph>
              
              <app-activity-overview 
                [contributedRepos]="contributedRepos"
                [activity]="activityOverview">
              </app-activity-overview>
              
              <app-contribution-activity 
                [activityGroups]="contributionActivity">
              </app-contribution-activity>
            </div>
            
            <!-- Repositories Tab Content -->
            <div *ngIf="activeTab === 'repositories'" class="tab-content">
              <div class="empty-state">
                <svg height="64" width="64" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
                </svg>
                <h3>Repositories</h3>
                <p>{{ user?.public_repos || 31 }} public repositories</p>
              </div>
            </div>
            
            <!-- Projects Tab Content -->
            <div *ngIf="activeTab === 'projects'" class="tab-content">
              <div class="empty-state">
                <svg height="64" width="64" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0ZM1.5 1.75v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25ZM11.75 3a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-1.5 0v-7.5a.75.75 0 0 1 .75-.75Zm-8.25.75a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0ZM8 3a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 3Z"/>
                </svg>
                <h3>Projects</h3>
                <p>No projects to display</p>
              </div>
            </div>
            
            <!-- Packages Tab Content -->
            <div *ngIf="activeTab === 'packages'" class="tab-content">
              <div class="empty-state">
                <svg height="64" width="64" viewBox="0 0 16 16" fill="currentColor">
                  <path d="m8.878.392 5.25 3.045c.54.314.872.89.872 1.514v6.098a1.75 1.75 0 0 1-.872 1.514l-5.25 3.045a1.75 1.75 0 0 1-1.756 0l-5.25-3.045A1.75 1.75 0 0 1 1 11.049V4.951c0-.624.332-1.201.872-1.514L7.122.392a1.75 1.75 0 0 1 1.756 0ZM7.875 1.69l-4.63 2.685L8 7.133l4.755-2.758-4.63-2.685a.248.248 0 0 0-.25 0ZM2.5 5.677v5.372c0 .09.047.171.125.216l4.625 2.683V8.432Zm6.25 8.271 4.625-2.683a.25.25 0 0 0 .125-.216V5.677L8.75 8.432Z"/>
                </svg>
                <h3>Packages</h3>
                <p>5 packages published</p>
              </div>
            </div>
            
            <!-- Stars Tab Content -->
            <div *ngIf="activeTab === 'stars'" class="tab-content">
              <div class="empty-state">
                <svg height="64" width="64" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z"/>
                </svg>
                <h3>Starred Repositories</h3>
                <p>6 starred repositories</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
      max-width: 1280px;
      margin: 0 auto;
      padding: 24px 32px;
      width: 100%;
      box-sizing: border-box;
    }

    .profile-layout {
      display: flex;
      gap: 24px;
    }

    .content-area {
      flex: 1;
      min-width: 0;
    }

    .tab-content {
      min-height: 200px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 64px 24px;
      text-align: center;
      color: #7d8590;
    }

    .empty-state svg {
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .empty-state h3 {
      font-size: 20px;
      font-weight: 600;
      color: #e6edf3;
      margin: 0 0 8px;
    }

    .empty-state p {
      font-size: 14px;
      margin: 0;
    }

    @media (max-width: 1024px) {
      .profile-layout {
        flex-direction: column;
      }

      .main-content {
        padding: 16px;
      }
    }
  `]
})
export class App implements OnInit {
  user: GitHubUser | null = null;
  contributions: ContributionDay[] = [];
  popularRepos: Repository[] = [];
  achievements: Achievement[] = [];
  organizations: Organization[] = [];
  contributedRepos: string[] = [];
  activityOverview = { commits: 83, pullRequests: 17, issues: 0, codeReview: 0 };
  contributionActivity: { month: string; year: number; items: ActivityItem[] }[] = [];

  activeTab: string = 'overview';
  selectedYear: number = new Date().getFullYear();

  constructor(
    private githubService: GithubService,
    private mockDataService: MockDataService
  ) { }

  ngOnInit() {
    this.loadUserData();
    this.loadContributions();
    this.loadMockData();
  }

  private loadUserData() {
    this.githubService.getUser('shreeramk').subscribe({
      next: (user) => {
        this.user = user;
      },
      error: (error) => {
        console.error('Error loading user data:', error);
        // Fallback to mock data
        this.user = {
          login: 'shreeramk',
          id: 12345678,
          node_id: '',
          avatar_url: 'https://avatars.githubusercontent.com/u/12345678',
          gravatar_id: '',
          url: '',
          html_url: 'https://github.com/shreeramk',
          followers_url: '',
          following_url: '',
          gists_url: '',
          starred_url: '',
          subscriptions_url: '',
          organizations_url: '',
          repos_url: '',
          events_url: '',
          received_events_url: '',
          type: 'User',
          site_admin: false,
          name: 'Shreeram Kushwaha',
          company: '@UptimeAI',
          blog: 'http://shreeramk.com',
          location: 'Bangalore, India',
          email: 'kushwaha.shreeram@gmail.com',
          hireable: true,
          bio: 'Director of Engineering @UptimeAI\nPython, Angular, Javascript, NodeJS, MongoDB, Influx DB, TimescaleDB, Streamsets, Kafka, AWS, Azure, HTML5, CSS',
          twitter_username: 'pom_fret',
          public_repos: 31,
          public_gists: 0,
          followers: 11,
          following: 3,
          created_at: '2015-01-01',
          updated_at: '2024-01-01'
        };
      }
    });
  }

  private loadContributions() {
    this.githubService.getContributions('shreeramk').subscribe({
      next: (data) => {
        this.contributions = data.contributions;
      },
      error: (error) => {
        console.error('Error loading contributions:', error);
      }
    });
  }

  private loadMockData() {
    // this.popularRepos = this.mockDataService.getPopularRepositories();
    this.loadPopularRepos();
    this.achievements = this.mockDataService.getAchievements();
    this.organizations = this.mockDataService.getOrganizations();
    this.contributedRepos = this.mockDataService.getContributedRepositories();
    this.activityOverview = this.mockDataService.getActivityOverview();
    this.contributionActivity = this.mockDataService.getContributionActivity();
  }

  private loadPopularRepos() {
    this.githubService.getRepos('shreeramk').subscribe({
      next: (repos) => {
        // Map API response to our Repository model
        // Sort by stargazers_count (descending) and take top 6
        this.popularRepos = repos
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6)
          .map(repo => ({
            name: repo.name,
            fullName: repo.full_name,
            description: repo.description,
            language: repo.language,
            languageColor: this.getLanguageColor(repo.language),
            isPublic: !repo.private,
            forkedFrom: repo.fork ? 'unknown/fork' : undefined, // API doesn't give parent name in simple list
            url: repo.html_url
          }));
      },
      error: (error) => {
        console.error('Error loading repos:', error);
        // Fallback to mock data
        this.popularRepos = this.mockDataService.getPopularRepositories();
      }
    });
  }

  private getLanguageColor(language: string): string {
    const colors: { [key: string]: string } = {
      'TypeScript': '#3178c6',
      'JavaScript': '#f1e05a',
      'Python': '#3572A5',
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'Java': '#b07219',
      'C#': '#178600',
      'Go': '#00ADD8',
      'Dart': '#00B4AB',
      'Jupyter Notebook': '#DA5B0B'
    };
    return colors[language] || '#8b949e';
  }

  onTabChange(tab: string) {
    this.activeTab = tab;
  }
}
