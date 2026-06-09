<header>

  <nav>

    <div class="logo">
  <img src="/images/logo.png" alt="Logo">
</div>

    <div class="menu">

      <a routerLink="/">Головна</a>

      <a routerLink="/styles">Напрями</a>

      <a routerLink="/schedule">Розклад</a>

      <a routerLink="/teachers">Викладачі</a>

      <a routerLink="/contacts">Контакти</a>

    </div>

    <button
      class="theme-btn"
      (click)="toggleTheme()">

      {{ darkMode ? '☀️' : '🌙' }}

    </button>

  </nav>

</header>