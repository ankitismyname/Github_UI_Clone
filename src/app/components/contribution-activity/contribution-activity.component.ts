import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityItem } from '../../models/github.models';

@Component({
    selector: 'app-contribution-activity',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="activity-section">
      <h2 class="section-title">Contribution activity</h2>
      
      <div *ngFor="let monthGroup of activityGroups" class="month-group">
        <h3 class="month-title">{{ monthGroup.month }} {{ monthGroup.year }}</h3>
        
        <div class="activity-timeline">
          <div *ngFor="let item of monthGroup.items" class="activity-item">
            <div class="activity-icon">
              <svg *ngIf="item.type === 'commit'" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5Zm-1.43-.75a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z"/>
              </svg>
              <svg *ngIf="item.type === 'pull-request'" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"/>
              </svg>
            </div>
            
            <div class="activity-content">
              <ng-container *ngIf="item.type === 'commit'">
                <span class="activity-text">Created {{ item.count }} commits in {{ item.repoName }}</span>
              </ng-container>
              
              <ng-container *ngIf="item.type === 'pull-request'">
                <div class="pr-item">
                  <span class="repo-name">{{ item.repoName }}</span>
                  <div class="pr-stats">
                    <span *ngIf="item.mergedCount" class="merged">
                      <span class="count">{{ item.mergedCount }}</span> merged
                    </span>
                    <span *ngIf="item.openCount" class="open">
                      <span class="count">{{ item.openCount }}</span> open
                    </span>
                  </div>
                </div>
              </ng-container>
            </div>

            <button class="expand-btn">
              <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <button class="show-more-btn">
        Show more activity
      </button>

      <p class="footer-note">
        Seeing something unexpected? Take a look at the <a href="#">GitHub profile guide</a>.
      </p>
    </div>
  `,
    styles: [`
    .activity-section {
      margin-top: 24px;
    }

    .section-title {
      font-size: 16px;
      font-weight: 400;
      color: #e6edf3;
      margin: 0 0 16px;
    }

    .month-group {
      margin-bottom: 24px;
    }

    .month-title {
      font-size: 14px;
      font-weight: 600;
      color: #e6edf3;
      margin: 0 0 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #30363d;
    }

    .activity-timeline {
      position: relative;
      padding-left: 24px;
    }

    .activity-timeline::before {
      content: '';
      position: absolute;
      left: 7px;
      top: 0;
      bottom: 0;
      width: 2px;
      background-color: #30363d;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 0;
      position: relative;
    }

    .activity-item:not(:last-child) {
      border-bottom: 1px solid #21262d;
    }

    .activity-icon {
      width: 16px;
      height: 16px;
      background-color: #0d1117;
      border: 2px solid #30363d;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      z-index: 1;
      margin-left: -24px;
      color: #7d8590;
    }

    .activity-icon svg {
      width: 12px;
      height: 12px;
    }

    .activity-content {
      flex: 1;
      font-size: 14px;
      color: #e6edf3;
    }

    .activity-text {
      color: #7d8590;
    }

    .pr-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    .repo-name {
      color: #7d8590;
    }

    .pr-stats {
      display: flex;
      gap: 12px;
    }

    .merged, .open {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #7d8590;
    }

    .merged .count {
      background-color: #8957e5;
      color: white;
      padding: 0 6px;
      border-radius: 10px;
      font-size: 11px;
    }

    .open .count {
      background-color: #238636;
      color: white;
      padding: 0 6px;
      border-radius: 10px;
      font-size: 11px;
    }

    .expand-btn {
      background: none;
      border: none;
      color: #7d8590;
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .expand-btn:hover {
      color: #2f81f7;
    }

    .show-more-btn {
      width: 100%;
      padding: 8px 16px;
      font-size: 12px;
      color: #2f81f7;
      background-color: #0d1117;
      border: 1px solid #30363d;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 16px;
    }

    .show-more-btn:hover {
      background-color: #21262d;
    }

    .footer-note {
      font-size: 12px;
      color: #7d8590;
      text-align: center;
      margin-top: 16px;
    }

    .footer-note a {
      color: #2f81f7;
      text-decoration: none;
    }

    .footer-note a:hover {
      text-decoration: underline;
    }
  `]
})
export class ContributionActivityComponent {
    @Input() activityGroups: { month: string; year: number; items: ActivityItem[] }[] = [];
}
