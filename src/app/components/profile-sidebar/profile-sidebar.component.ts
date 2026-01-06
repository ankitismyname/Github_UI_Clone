import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GitHubUser, Achievement, Organization } from '../../models/github.models';

@Component({
    selector: 'app-profile-sidebar',
    standalone: true,
    imports: [CommonModule],
    template: `
    <aside class="sidebar">
      <div class="avatar-section">
        <img [src]="user?.avatar_url || 'https://avatars.githubusercontent.com/u/0'" 
             [alt]="user?.name || 'User'" 
             class="avatar" />
        <span class="status-emoji">😎</span>
      </div>
      
      <div class="name-section">
        <h1 class="display-name">{{ user?.name || 'Loading...' }}</h1>
        <p class="username">{{ user?.login || '' }}</p>
      </div>
      
      <p class="bio">{{ user?.bio || '' }}</p>
      
      <button class="edit-profile-btn">Edit profile</button>
      
      <div class="follow-stats">
        <a href="#" class="follow-link">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.508 5.508 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5ZM11 4a3.001 3.001 0 0 1 2.22 5.018 5.01 5.01 0 0 1 2.56 3.012.749.749 0 0 1-.885.954.752.752 0 0 1-.549-.514 3.507 3.507 0 0 0-2.522-2.372.75.75 0 0 1-.574-.73v-.352a.75.75 0 0 1 .416-.672A1.5 1.5 0 0 0 11 5.5.75.75 0 0 1 11 4Zm-5.5-.5a2 2 0 1 0-.001 3.999A2 2 0 0 0 5.5 3.5Z"/>
          </svg>
          <strong>{{ user?.followers || 0 }}</strong> followers
        </a>
        <span class="dot">·</span>
        <a href="#" class="follow-link">
          <strong>{{ user?.following || 0 }}</strong> following
        </a>
      </div>
      
      <ul class="info-list">
        <li *ngIf="user?.company">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75Zm4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z"/>
          </svg>
          <span>{{ user?.company }}</span>
        </li>
        <li *ngIf="user?.location">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192 0ZM8 14.5l3.182-3.182a5 5 0 1 0-7.071 0L8 14.5Zm0-5.994a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Zm0-1.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>
          </svg>
          <span>{{ user?.location }}</span>
        </li>
        <li *ngIf="user?.email">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 12.251c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V5.809L8.38 9.397a.75.75 0 0 1-.76 0L1.5 5.809v6.442Zm13-8.181v-.32a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25v.32L8 7.88Z"/>
          </svg>
          <a [href]="'mailto:' + user?.email">{{ user?.email }}</a>
        </li>
        <li *ngIf="user?.blog">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z"/>
          </svg>
          <a [href]="user?.blog" target="_blank">{{ user?.blog }}</a>
        </li>
        <li>
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25Zm6.11 7.56L5.373 6.573a.74.74 0 0 1-.037.04l-2.49 2.49a.749.749 0 1 1-1.06-1.06l2.49-2.49.04-.038L1.83 3.029a.749.749 0 0 1 1.06-1.06l2.489 2.489a.732.732 0 0 1 .04.037l2.486-2.487a.749.749 0 0 1 1.061.001.749.749 0 0 1-.001 1.06L6.479 5.554l.037.04 2.486 2.486a.749.749 0 1 1-1.06 1.06l-2.489-2.49-.04.038 2.49 2.489a.749.749 0 0 1-1.06 1.06l-2.49-2.49a.754.754 0 0 1-.037-.04L3.83 11.129a.749.749 0 0 1-1.06-1.06Z"/>
          </svg>
          <a href="https://linkedin.com/in/shreeramkushwaha" target="_blank">in/shreeramkushwaha</a>
        </li>
        <li *ngIf="user?.twitter_username">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 1200 1227" fill="currentColor">
            <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"/>
          </svg>
          <a [href]="'https://twitter.com/' + user?.twitter_username" target="_blank">&#64;{{ user?.twitter_username }}</a>
        </li>
      </ul>
      
      <div class="achievements-section">
        <h2 class="section-title">Achievements</h2>
        <div class="achievements-grid">
          <div class="achievement" *ngFor="let achievement of achievements">
            <div class="achievement-icon" [ngClass]="achievement.icon">
              <span *ngIf="achievement.count" class="achievement-count">x{{ achievement.count }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="organizations-section">
        <h2 class="section-title">Organizations</h2>
        <div class="organizations-grid">
          <div class="organization" *ngFor="let org of organizations">
            <div class="org-avatar">
              <svg height="24" width="24" viewBox="0 0 16 16" fill="currentColor">
                <path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25Z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </aside>
  `,
    styles: [`
    .sidebar {
      width: 296px;
      padding: 0 16px;
    }

    .avatar-section {
      position: relative;
      margin-top: -32px;
    }

    .avatar {
      width: 296px;
      height: 296px;
      border-radius: 50%;
      border: 1px solid #30363d;
    }

    .status-emoji {
      position: absolute;
      bottom: 20px;
      right: 20px;
      width: 38px;
      height: 38px;
      background-color: #0d1117;
      border: 1px solid #30363d;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
    }

    .name-section {
      margin-top: 16px;
    }

    .display-name {
      font-size: 24px;
      font-weight: 600;
      color: #e6edf3;
      margin: 0;
      line-height: 1.25;
    }

    .username {
      font-size: 20px;
      font-weight: 300;
      color: #7d8590;
      margin: 0;
    }

    .bio {
      font-size: 16px;
      color: #e6edf3;
      margin: 16px 0;
      line-height: 1.5;
    }

    .edit-profile-btn {
      width: 100%;
      padding: 5px 16px;
      font-size: 14px;
      font-weight: 500;
      color: #c9d1d9;
      background-color: #21262d;
      border: 1px solid #30363d;
      border-radius: 6px;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .edit-profile-btn:hover {
      background-color: #30363d;
      border-color: #8b949e;
    }

    .follow-stats {
      display: flex;
      align-items: center;
      gap: 4px;
      margin: 16px 0;
      font-size: 14px;
      color: #7d8590;
    }

    .follow-link {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #7d8590;
      text-decoration: none;
    }

    .follow-link:hover {
      color: #2f81f7;
    }

    .follow-link strong {
      color: #e6edf3;
    }

    .follow-link svg {
      color: #7d8590;
    }

    .dot {
      color: #7d8590;
    }

    .info-list {
      list-style: none;
      padding: 0;
      margin: 16px 0;
    }

    .info-list li {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 4px 0;
      font-size: 14px;
      color: #7d8590;
    }

    .info-list li svg {
      flex-shrink: 0;
      color: #7d8590;
    }

    .info-list li a {
      color: #7d8590;
      text-decoration: none;
    }

    .info-list li a:hover {
      color: #2f81f7;
      text-decoration: underline;
    }

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #e6edf3;
      margin: 16px 0 8px;
      padding-top: 16px;
      border-top: 1px solid #21262d;
    }

    .achievements-grid {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .achievement {
      position: relative;
    }

    .achievement-icon {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }

    .achievement-icon.arctic {
      background: linear-gradient(135deg, #0d4a6b, #1a7f9d);
    }

    .achievement-icon.yolo {
      background: linear-gradient(135deg, #8b4513, #cd853f);
    }

    .achievement-icon.pull-shark {
      background: linear-gradient(135deg, #1a73e8, #34a853);
    }

    .achievement-icon::before {
      content: '🏆';
    }

    .achievement-count {
      position: absolute;
      bottom: -4px;
      right: -4px;
      background-color: #21262d;
      border: 2px solid #0d1117;
      border-radius: 8px;
      padding: 0 4px;
      font-size: 10px;
      color: #7d8590;
    }

    .organizations-grid {
      display: flex;
      gap: 8px;
    }

    .org-avatar {
      width: 32px;
      height: 32px;
      background-color: #21262d;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7d8590;
    }

    @media (max-width: 1024px) {
      .sidebar {
        width: 100%;
        max-width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .avatar-section {
        margin-top: 0;
      }

      .avatar {
        width: 200px;
        height: 200px;
      }

      .info-list li {
        justify-content: center;
      }

      .follow-stats {
        justify-content: center;
      }

      .achievements-grid,
      .organizations-grid {
        justify-content: center;
      }

      .edit-profile-btn {
        max-width: 200px;
      }
    }
  `]
})
export class ProfileSidebarComponent {
    @Input() user: GitHubUser | null = null;
    @Input() achievements: Achievement[] = [];
    @Input() organizations: Organization[] = [];
}
