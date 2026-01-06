import { Component } from '@angular/core';

@Component({
    selector: 'app-header',
    standalone: true,
    template: `
    <header class="header">
      <div class="header-left">
        <button class="menu-btn" aria-label="Menu">
          <svg height="24" width="24" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75Zm0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75ZM1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z"/>
          </svg>
        </button>
        <a href="#" class="logo">
          <svg height="32" viewBox="0 0 16 16" width="32" fill="white">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/>
          </svg>
        </a>
        <span class="username-link">shreeramk</span>
      </div>
      
      <div class="header-center">
        <div class="search-box">
          <svg class="search-icon" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"/>
          </svg>
          <span class="search-placeholder">Type <kbd>/</kbd> to search</span>
        </div>
      </div>
      
      <div class="header-right">
        <button class="icon-btn" aria-label="Create new">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z"/>
          </svg>
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" class="dropdown-caret">
            <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"/>
          </svg>
        </button>
        <button class="icon-btn" aria-label="Issues">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/>
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"/>
          </svg>
        </button>
        <button class="icon-btn" aria-label="Pull requests">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"/>
          </svg>
        </button>
        <button class="icon-btn notification-btn" aria-label="Notifications">
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 16a2 2 0 0 0 1.985-1.75c.017-.137-.097-.25-.235-.25h-3.5c-.138 0-.252.113-.235.25A2 2 0 0 0 8 16ZM3 5a5 5 0 0 1 10 0v2.947c0 .05.015.098.042.139l1.703 2.555A1.519 1.519 0 0 1 13.482 13H2.518a1.516 1.516 0 0 1-1.263-2.36l1.703-2.554A.255.255 0 0 0 3 7.947Zm5-3.5A3.5 3.5 0 0 0 4.5 5v2.947c0 .346-.102.683-.294.97l-1.703 2.556a.017.017 0 0 0-.003.01l.001.006c0 .002.002.004.004.006l.006.004.007.001h10.964l.007-.001.006-.004.004-.006.001-.007a.017.017 0 0 0-.003-.01l-1.703-2.554a1.745 1.745 0 0 1-.294-.97V5A3.5 3.5 0 0 0 8 1.5Z"/>
          </svg>
          <span class="notification-dot"></span>
        </button>
        <div class="avatar-container">
          <img src="https://avatars.githubusercontent.com/u/12345678" alt="User avatar" class="header-avatar" />
          <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" class="dropdown-caret">
            <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"/>
          </svg>
        </div>
      </div>
    </header>
  `,
    styles: [`
    .header {
      background-color: #010409;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #30363d;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .menu-btn {
      display: none;
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 4px;
    }

    .logo {
      display: flex;
      align-items: center;
      color: white;
    }

    .username-link {
      color: #7d8590;
      font-size: 14px;
      font-weight: 600;
    }

    .username-link:hover {
      color: white;
    }

    .header-center {
      flex: 1;
      max-width: 400px;
      margin: 0 16px;
    }

    .search-box {
      background-color: #0d1117;
      border: 1px solid #30363d;
      border-radius: 6px;
      padding: 6px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #7d8590;
      font-size: 14px;
      cursor: text;
    }

    .search-box:focus-within {
      border-color: #1f6feb;
      box-shadow: 0 0 0 3px rgba(31, 111, 235, 0.3);
    }

    .search-icon {
      color: #7d8590;
    }

    .search-placeholder {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .search-placeholder kbd {
      background-color: #21262d;
      border: 1px solid #30363d;
      border-radius: 4px;
      padding: 0 6px;
      font-family: inherit;
      font-size: 12px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .icon-btn {
      background: none;
      border: 1px solid #30363d;
      border-radius: 6px;
      color: white;
      cursor: pointer;
      padding: 6px 10px;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .icon-btn:hover {
      background-color: #21262d;
    }

    .notification-btn {
      position: relative;
      border: none;
      padding: 6px;
    }

    .notification-dot {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 8px;
      height: 8px;
      background-color: #1f6feb;
      border-radius: 50%;
    }

    .dropdown-caret {
      width: 12px;
      height: 12px;
    }

    .avatar-container {
      display: flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
    }

    .header-avatar {
      width: 20px;
      height: 20px;
      border-radius: 50%;
    }

    @media (max-width: 768px) {
      .menu-btn {
        display: block;
      }

      .header-center {
        display: none;
      }

      .icon-btn:not(.notification-btn) {
        display: none;
      }
    }
  `]
})
export class HeaderComponent { }
