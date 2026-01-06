import { Injectable } from '@angular/core';
import { Repository, ActivityItem, Achievement, Organization } from '../models/github.models';

@Injectable({
    providedIn: 'root'
})
export class MockDataService {

    getPopularRepositories(): Repository[] {
        return [
            {
                name: 'Complete-Python-3-Bootcamp',
                fullName: 'shreeramk/Complete-Python-3-Bootcamp',
                description: 'Course Files for Complete Python 3 Bootcamp Course on Udemy',
                language: 'Jupyter Notebook',
                languageColor: '#DA5B0B',
                isPublic: true,
                forkedFrom: 'Pierian-Data/Complete-Python-3-Bootcamp'
            },
            {
                name: 'flutter_login_ui',
                fullName: 'shreeramk/flutter_login_ui',
                description: 'https://youtu.be/6kaEb1Tb444',
                language: 'Dart',
                languageColor: '#00B4AB',
                isPublic: true,
                forkedFrom: 'MarcusNg/flutter_login_ui'
            },
            {
                name: 'gitignore',
                fullName: 'shreeramk/gitignore',
                description: 'A collection of useful .gitignore templates',
                language: '',
                languageColor: '',
                isPublic: true,
                forkedFrom: 'github/gitignore'
            },
            {
                name: 'node-opcua-logger',
                fullName: 'shreeramk/node-opcua-logger',
                description: 'An OPCUA Client for logging data to InfluxDB! 🔥🦊',
                language: 'JavaScript',
                languageColor: '#f1e05a',
                isPublic: true,
                forkedFrom: 'coussej/node-opcua-logger'
            },
            {
                name: 'kafkajs',
                fullName: 'shreeramk/kafkajs',
                description: 'A modern Apache Kafka client for node.js',
                language: 'JavaScript',
                languageColor: '#f1e05a',
                isPublic: true,
                forkedFrom: 'tulios/kafkajs'
            },
            {
                name: 'node-opcua-1',
                fullName: 'shreeramk/node-opcua-1',
                description: 'an implementation of a OPC UA stack fully written in javascript and nodejs - http://node-opcua.github.io/',
                language: 'TypeScript',
                languageColor: '#3178c6',
                isPublic: true,
                forkedFrom: 'node-opcua/node-opcua'
            }
        ];
    }

    getContributedRepositories(): string[] {
        return [
            'UptimeAI/uptime_webapp',
            'UptimeAI/uptime_server',
            'UptimeAI/uptime_ml'
        ];
    }

    getActivityOverview(): { commits: number; pullRequests: number; issues: number; codeReview: number } {
        return {
            commits: 83,
            pullRequests: 17,
            issues: 0,
            codeReview: 0
        };
    }

    getContributionActivity(): { month: string; year: number; items: ActivityItem[] }[] {
        return [
            {
                month: 'October',
                year: 2025,
                items: [
                    {
                        type: 'commit',
                        repoName: '11 repositories',
                        count: 56
                    },
                    {
                        type: 'pull-request',
                        repoName: 'UptimeAI/uptime_webapp',
                        mergedCount: 15,
                        openCount: 1
                    },
                    {
                        type: 'pull-request',
                        repoName: 'UptimeAI/uptime_ml',
                        mergedCount: 5
                    },
                    {
                        type: 'pull-request',
                        repoName: 'UptimeAI/uptime_scripts',
                        mergedCount: 4
                    },
                    {
                        type: 'pull-request',
                        repoName: 'UptimeAI/uptime_engine',
                        mergedCount: 1
                    },
                    {
                        type: 'pull-request',
                        repoName: 'UptimeAI/uptime_ml_encrypted',
                        mergedCount: 1
                    }
                ]
            }
        ];
    }

    getAchievements(): Achievement[] {
        return [
            { name: 'Arctic Code Vault Contributor', icon: 'arctic' },
            { name: 'YOLO', icon: 'yolo' },
            { name: 'Pull Shark', icon: 'pull-shark', count: 4 }
        ];
    }

    getOrganizations(): Organization[] {
        return [
            { name: 'UptimeAI', avatarUrl: '' }
        ];
    }

    getYears(): number[] {
        const currentYear = new Date().getFullYear();
        const years = [];
        for (let year = currentYear; year >= 2013; year--) {
            years.push(year);
        }
        return years;
    }
}
