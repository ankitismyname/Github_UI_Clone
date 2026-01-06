import { Component, Input, OnChanges, SimpleChanges, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ContributionDay } from '../../models/github.models';

@Component({
    selector: 'app-contribution-graph',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="contribution-container">
      <div class="contribution-header">
        <h2 class="contribution-title">{{ totalContributions }} contributions in the last year</h2>
        <div class="contribution-actions">
          <span class="contribution-settings">Contribution settings</span>
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"/>
          </svg>
        </div>
      </div>
      
      <div class="graph-container">
        <div class="graph-wrapper">
          <div class="months-row">
            <span *ngFor="let month of months" class="month-label">{{ month }}</span>
          </div>
          <div class="graph-body">
            <div class="days-column">
              <span class="day-label"></span>
              <span class="day-label">Mon</span>
              <span class="day-label"></span>
              <span class="day-label">Wed</span>
              <span class="day-label"></span>
              <span class="day-label">Fri</span>
              <span class="day-label"></span>
            </div>
            <div class="cells-grid">
              <div *ngFor="let week of weeks; let i = index" class="week-column">
                <div *ngFor="let day of week" 
                     class="cell" 
                     [class.level-0]="day.level === 0"
                     [class.level-1]="day.level === 1"
                     [class.level-2]="day.level === 2"
                     [class.level-3]="day.level === 3"
                     [class.level-4]="day.level === 4"
                     [attr.data-date]="day.date"
                     [attr.data-count]="day.count"
                     [title]="day.count + ' contributions on ' + day.date">
                </div>
              </div>
            </div>
          </div>
          <div class="legend-row">
            <a href="#" class="learn-link">Learn how we count contributions</a>
            <div class="legend">
              <span class="legend-label">Less</span>
              <div class="cell level-0"></div>
              <div class="cell level-1"></div>
              <div class="cell level-2"></div>
              <div class="cell level-3"></div>
              <div class="cell level-4"></div>
              <span class="legend-label">More</span>
            </div>
          </div>
        </div>
        
        <div class="year-selector">
          <button *ngFor="let year of years" 
                  class="year-btn" 
                  [class.active]="year === selectedYear"
                  (click)="selectYear(year)">
            {{ year }}
          </button>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .contribution-container {
      background-color: #0d1117;
      border: 1px solid #30363d;
      border-radius: 6px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .contribution-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .contribution-title {
      font-size: 16px;
      font-weight: 400;
      color: #e6edf3;
      margin: 0;
    }

    .contribution-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #7d8590;
      font-size: 12px;
      cursor: pointer;
    }

    .contribution-actions:hover {
      color: #2f81f7;
    }

    .graph-container {
      display: flex;
      gap: 16px;
    }

    .graph-wrapper {
      flex: 1;
      overflow-x: auto;
    }

    .months-row {
      display: flex;
      padding-left: 32px;
      margin-bottom: 4px;
    }

    .month-label {
      font-size: 10px;
      color: #7d8590;
      flex: 1;
      min-width: 56px;
    }

    .graph-body {
      display: flex;
    }

    .days-column {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-right: 4px;
    }

    .day-label {
      font-size: 10px;
      color: #7d8590;
      height: 11px;
      line-height: 11px;
    }

    .cells-grid {
      display: flex;
      gap: 3px;
    }

    .week-column {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .cell {
      width: 11px;
      height: 11px;
      border-radius: 2px;
      outline: 1px solid rgba(27, 31, 35, 0.06);
      outline-offset: -1px;
    }

    .cell.level-0 {
      background-color: #161b22;
    }

    .cell.level-1 {
      background-color: #0e4429;
    }

    .cell.level-2 {
      background-color: #006d32;
    }

    .cell.level-3 {
      background-color: #26a641;
    }

    .cell.level-4 {
      background-color: #39d353;
    }

    .legend-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 8px;
      padding-left: 32px;
    }

    .learn-link {
      font-size: 12px;
      color: #7d8590;
      text-decoration: none;
    }

    .learn-link:hover {
      color: #2f81f7;
    }

    .legend {
      display: flex;
      align-items: center;
      gap: 3px;
    }

    .legend-label {
      font-size: 10px;
      color: #7d8590;
      margin: 0 4px;
    }

    .year-selector {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-top: 20px;
    }

    .year-btn {
      background: none;
      border: none;
      color: #7d8590;
      font-size: 12px;
      padding: 4px 12px;
      cursor: pointer;
      text-align: right;
      border-radius: 6px;
    }

    .year-btn:hover {
      color: #e6edf3;
    }

    .year-btn.active {
      background-color: #0969da;
      color: white;
    }

    @media (max-width: 768px) {
      .graph-container {
        flex-direction: column;
      }

      .year-selector {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        padding-top: 8px;
      }

      .months-row {
        padding-left: 0;
      }

      .days-column {
        display: none;
      }

      .legend-row {
        padding-left: 0;
        flex-direction: column;
        gap: 8px;
      }
    }
  `]
})
export class ContributionGraphComponent implements OnChanges {
    @Input() contributions: ContributionDay[] = [];
    @Input() selectedYear: number = new Date().getFullYear();

    weeks: ContributionDay[][] = [];
    months: string[] = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    years: number[] = [];
    totalContributions: number = 0;

    private isBrowser: boolean;

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
        // Generate years from current year back to 2013
        const currentYear = new Date().getFullYear();
        for (let year = currentYear; year >= 2013; year--) {
            this.years.push(year);
        }
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['contributions'] && this.contributions.length > 0) {
            this.processContributions();
        }
    }

    private processContributions() {
        // Calculate total contributions
        this.totalContributions = this.contributions.reduce((sum, day) => sum + day.count, 0);

        // Group contributions into weeks (7 days each)
        this.weeks = [];
        let currentWeek: ContributionDay[] = [];

        // Fill in any missing days at the start to align with Sunday
        const firstDate = new Date(this.contributions[0]?.date);
        const startDay = firstDate.getDay();

        for (let i = 0; i < startDay; i++) {
            currentWeek.push({ date: '', count: 0, level: 0 });
        }

        for (const day of this.contributions) {
            currentWeek.push(day);
            if (currentWeek.length === 7) {
                this.weeks.push(currentWeek);
                currentWeek = [];
            }
        }

        // Add remaining days
        if (currentWeek.length > 0) {
            while (currentWeek.length < 7) {
                currentWeek.push({ date: '', count: 0, level: 0 });
            }
            this.weeks.push(currentWeek);
        }
    }

    selectYear(year: number) {
        this.selectedYear = year;
    }
}
