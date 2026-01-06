import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Repository } from '../../models/github.models';

@Component({
    selector: 'app-popular-repos',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="repos-section">
      <div class="section-header">
        <h2 class="section-title">Popular repositories</h2>
        <a href="#" class="customize-link">Customize your pins</a>
      </div>
      
      <div class="repos-grid">
        <div *ngFor="let repo of repositories" class="repo-card">
          <div class="repo-header">
            <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" class="repo-icon">
              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
            </svg>
            <a href="#" class="repo-name">{{ repo.name }}</a>
            <span class="repo-visibility">Public</span>
          </div>
          <p *ngIf="repo.forkedFrom" class="forked-from">Forked from <a href="#">{{ repo.forkedFrom }}</a></p>
          <p class="repo-description">{{ repo.description }}</p>
          <div class="repo-footer" *ngIf="repo.language">
            <span class="language">
              <span class="language-dot" [style.background-color]="repo.languageColor"></span>
              {{ repo.language }}
            </span>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .repos-section {
      margin-bottom: 24px;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .section-title {
      font-size: 16px;
      font-weight: 400;
      color: #e6edf3;
      margin: 0;
    }

    .customize-link {
      font-size: 12px;
      color: #2f81f7;
      text-decoration: none;
    }

    .customize-link:hover {
      text-decoration: underline;
    }

    .repos-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .repo-card {
      background-color: #0d1117;
      border: 1px solid #30363d;
      border-radius: 6px;
      padding: 16px;
      display: flex;
      flex-direction: column;
    }

    .repo-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .repo-icon {
      color: #7d8590;
      flex-shrink: 0;
    }

    .repo-name {
      color: #2f81f7;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }

    .repo-name:hover {
      text-decoration: underline;
    }

    .repo-visibility {
      font-size: 12px;
      color: #7d8590;
      border: 1px solid #30363d;
      border-radius: 12px;
      padding: 0 8px;
      margin-left: auto;
    }

    .forked-from {
      font-size: 12px;
      color: #7d8590;
      margin: 0 0 8px;
    }

    .forked-from a {
      color: #7d8590;
      text-decoration: none;
    }

    .forked-from a:hover {
      color: #2f81f7;
      text-decoration: underline;
    }

    .repo-description {
      font-size: 12px;
      color: #7d8590;
      margin: 0 0 16px;
      flex: 1;
      line-height: 1.5;
    }

    .repo-footer {
      margin-top: auto;
    }

    .language {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #7d8590;
    }

    .language-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    @media (max-width: 768px) {
      .repos-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class PopularReposComponent {
    @Input() repositories: Repository[] = [];
}
