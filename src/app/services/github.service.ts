import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import { GitHubUser, ContributionData, ContributionDay, Repository } from '../models/github.models';

@Injectable({
    providedIn: 'root'
})
export class GithubService {
    private baseUrl = 'https://api.github.com';
    private contributionsApiUrl = 'https://github-contributions-api.jogruber.de/v4';

    constructor(private http: HttpClient) { }

    // Get user profile from GitHub API
    getUser(username: string): Observable<GitHubUser> {
        return this.http.get<GitHubUser>(`${this.baseUrl}/users/${username}`);
    }

    // Get user repos from GitHub API
    getRepos(username: string): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/users/${username}/repos?sort=updated&per_page=100`);
    }

    // Get contribution data from third-party API
    getContributions(username: string): Observable<ContributionData> {
        return this.http.get<ContributionData>(`${this.contributionsApiUrl}/${username}?y=last`).pipe(
            catchError(() => {
                // If API fails, return mock data
                return of(this.generateMockContributions());
            })
        );
    }

    // Generate mock contribution data as fallback
    private generateMockContributions(): ContributionData {
        const contributions: ContributionDay[] = [];
        const today = new Date();
        const oneYearAgo = new Date(today);
        oneYearAgo.setFullYear(today.getFullYear() - 1);

        let currentDate = new Date(oneYearAgo);
        let total = 0;

        while (currentDate <= today) {
            const count = Math.random() > 0.3 ? Math.floor(Math.random() * 15) : 0;
            total += count;

            contributions.push({
                date: currentDate.toISOString().split('T')[0],
                count: count,
                level: count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4
            });

            currentDate.setDate(currentDate.getDate() + 1);
        }

        const year = today.getFullYear().toString();
        return {
            total: { [year]: total },
            contributions
        };
    }
}
