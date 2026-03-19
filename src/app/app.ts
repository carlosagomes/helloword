import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  angularVersion = '20';
  currentYear = new Date().getFullYear();
  showToast = false;
  toastMessage = '';
  codeSnippet: SafeHtml;

  constructor(private sanitizer: DomSanitizer) {
    const raw = `<code>`
      + `<span class="kw">@Component</span>({<br>`
      + `&nbsp;&nbsp;selector: <span class="str">'app-root'</span>,<br>`
      + `&nbsp;&nbsp;template: <span class="str">\`<br>`
      + `&nbsp;&nbsp;&nbsp;&nbsp;&lt;h1&gt;Hello World!&lt;/h1&gt;<br>`
      + `&nbsp;&nbsp;\`</span><br>`
      + `})<br>`
      + `<span class="kw">export class</span> AppComponent {<br>`
      + `&nbsp;&nbsp;title = <span class="str">'helloword'</span>;<br>`
      + `}</code>`;
    this.codeSnippet = this.sanitizer.bypassSecurityTrustHtml(raw);
  }

  stats = [
    { value: '4M+', label: 'Developers' },
    { value: '90k+', label: 'GitHub Stars' },
    { value: '10+', label: 'Years' },
  ];

  features = [
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
      title: 'Performance',
      description: 'Renderização otimizada e tree-shaking para bundles minúsculos e apps ultrarrápidos.'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
      title: 'Modular',
      description: 'Arquitetura baseada em componentes standalone que facilita a manutenção e reutilização.'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      title: 'Seguro',
      description: 'Proteção built-in contra XSS, CSRF e injeção com sanitização automática.'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      title: 'Universal',
      description: 'SSR, SSG e PWA nativos. Deploy em qualquer plataforma: cloud, edge ou on-premise.'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      title: 'TypeScript First',
      description: 'Tipagem estática end-to-end com autocompletar avançado e detecção de erros em tempo real.'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      title: 'Ecossistema',
      description: 'Milhares de bibliotecas, ferramentas e uma comunidade global ativa e colaborativa.'
    }
  ];

  showNotification(message: string) {
    this.toastMessage = message;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }

  onGetStarted() {
    this.showNotification('Projeto iniciado com sucesso! 🚀');
  }

  onLearnMore() {
    window.open('https://angular.dev', '_blank');
  }
}
