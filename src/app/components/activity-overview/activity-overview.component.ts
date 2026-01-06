import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activity-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="activity-container">
      <div class="orgs-bar">
        <button class="org-btn active">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.508 5.508 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5ZM11 4a3.001 3.001 0 0 1 2.22 5.018 5.01 5.01 0 0 1 2.56 3.012.749.749 0 0 1-.885.954.752.752 0 0 1-.549-.514 3.507 3.507 0 0 0-2.522-2.372.75.75 0 0 1-.574-.73v-.352a.75.75 0 0 1 .416-.672A1.5 1.5 0 0 0 11 5.5.75.75 0 0 1 11 4Zm-5.5-.5a2 2 0 1 0-.001 3.999A2 2 0 0 0 5.5 3.5Z"/>
          </svg>
          &#64;UptimeAI
        </button>
        <button class="org-btn">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z"/>
          </svg>
          &#64;timescale
        </button>
      </div>

      <div class="activity-content">
        <div class="contributed-to">
          <h3 class="subsection-title">Activity overview</h3>
          <div class="contributed-repos">
            <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" class="repo-icon">
              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
            </svg>
            <div class="repos-list">
              <span>Contributed to </span>
              <a href="#" class="repo-link">UptimeAI/uptime_webapp</a>,
              <a href="#" class="repo-link">UptimeAI/uptime_server</a>,
              <a href="#" class="repo-link">UptimeAI/uptime_ml</a>
              <br>
              <span class="other-repos">and 13 other repositories</span>
            </div>
          </div>
        </div>

        <div class="activity-chart">
          <div class="diamond-chart">
            <!-- Axes -->
            <div class="axis vertical"></div>
            <div class="axis horizontal"></div>
            
            <!-- Labels -->
            <span class="axis-label top">Code review</span>
            <span class="axis-label right">Issues</span>
            <span class="axis-label bottom">
              <span class="percentage">{{ activity.pullRequests }}%</span>
              <span class="label-text">Pull requests</span>
            </span>
            <span class="axis-label left">
              <span class="percentage">{{ activity.commits }}%</span>
              <span class="label-text">Commits</span>
            </span>
            
            <!-- Diamond shape (kite) -->
            <svg class="diamond-svg" viewBox="0 0 200 200">
              <!-- The filled diamond shape based on percentages -->
              <polygon 
                [attr.points]="getDiamondPoints()"
                fill="rgba(57, 211, 83, 0.3)"
                stroke="#39d353"
                stroke-width="2"/>
              
              <!-- Center dot -->
              <circle cx="100" cy="100" r="4" fill="#39d353"/>
              
              <!-- Data point indicators -->
              <circle [attr.cx]="100" [attr.cy]="100 - (activity.codeReview * 0.7)" r="4" fill="#39d353" *ngIf="activity.codeReview > 0"/>
              <circle [attr.cx]="100 + (activity.issues * 0.7)" [attr.cy]="100" r="4" fill="#39d353" *ngIf="activity.issues > 0"/>
              <circle [attr.cx]="100" [attr.cy]="100 + (activity.pullRequests * 0.7)" r="4" fill="#39d353"/>
              <circle [attr.cx]="100 - (activity.commits * 0.7)" [attr.cy]="100" r="4" fill="#39d353"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .activity-container {
      background-color: #0d1117;
      border: 1px solid #30363d;
      border-radius: 6px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .orgs-bar {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }

    .org-btn {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 12px;
      font-size: 12px;
      color: #7d8590;
      background-color: #21262d;
      border: 1px solid #30363d;
      border-radius: 16px;
      cursor: pointer;
    }

    .org-btn:hover {
      background-color: #30363d;
    }

    .org-btn.active {
      color: #e6edf3;
      background-color: #30363d;
      border-color: #8b949e;
    }

    .org-btn svg {
      width: 14px;
      height: 14px;
    }

    .activity-content {
      display: flex;
      gap: 24px;
    }

    .contributed-to {
      flex: 1;
    }

    .subsection-title {
      font-size: 14px;
      font-weight: 400;
      color: #e6edf3;
      margin: 0 0 12px;
    }

    .contributed-repos {
      display: flex;
      gap: 8px;
      font-size: 12px;
      color: #7d8590;
    }

    .repo-icon {
      color: #7d8590;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .repos-list {
      line-height: 1.6;
    }

    .repo-link {
      color: #2f81f7;
      text-decoration: none;
    }

    .repo-link:hover {
      text-decoration: underline;
    }

    .other-repos {
      color: #7d8590;
    }

    .activity-chart {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .diamond-chart {
      position: relative;
      width: 220px;
      height: 220px;
    }

    .axis {
      position: absolute;
      background-color: #30363d;
    }

    .axis.vertical {
      width: 1px;
      height: 100%;
      left: 50%;
      top: 0;
      transform: translateX(-50%);
    }

    .axis.horizontal {
      height: 1px;
      width: 100%;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
    }

    .axis-label {
      position: absolute;
      font-size: 11px;
      color: #7d8590;
      white-space: nowrap;
    }

    .axis-label.top {
      top: -5px;
      left: 50%;
      transform: translateX(-50%);
    }

    .axis-label.right {
      right: -15px;
      top: 50%;
      transform: translateY(-50%);
    }

    .axis-label.bottom {
      bottom: -5px;
      left: 50%;
      transform: translateX(-50%);
      text-align: center;
    }

    .axis-label.left {
      left: -15px;
      top: 50%;
      transform: translateY(-50%);
      text-align: right;
    }

    .axis-label .percentage {
      display: block;
      color: #e6edf3;
      font-weight: 500;
      font-size: 12px;
    }

    .axis-label .label-text {
      display: block;
      font-size: 10px;
    }

    .diamond-svg {
      position: absolute;
      top: 10px;
      left: 10px;
      width: 200px;
      height: 200px;
    }

    @media (max-width: 768px) {
      .activity-content {
        flex-direction: column;
      }

      .orgs-bar {
        flex-wrap: wrap;
      }

      .diamond-chart {
        margin: 20px auto;
      }
    }
  `]
})
export class ActivityOverviewComponent {
  @Input() contributedRepos: string[] = [];
  @Input() activity = { commits: 83, pullRequests: 17, issues: 0, codeReview: 0 };

  getDiamondPoints(): string {
    const centerX = 100;
    const centerY = 100;
    const maxRadius = 70;

    // Calculate points based on percentages (scaled to max radius)
    const topY = centerY - (this.activity.codeReview / 100 * maxRadius) - 5; // Code review (top)
    const rightX = centerX + (this.activity.issues / 100 * maxRadius) + 5; // Issues (right)
    const bottomY = centerY + (this.activity.pullRequests / 100 * maxRadius); // Pull requests (bottom)
    const leftX = centerX - (this.activity.commits / 100 * maxRadius); // Commits (left)

    // Return SVG polygon points: top, right, bottom, left
    return `${centerX},${topY} ${rightX},${centerY} ${centerX},${bottomY} ${leftX},${centerY}`;
  }
}
