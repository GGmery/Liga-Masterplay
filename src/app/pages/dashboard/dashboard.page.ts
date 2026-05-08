import { Component, OnInit, OnDestroy, ElementRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { Match } from '../../models';
import { SoccerService } from '../../services/soccer.service';
import { AuthService } from '../../services/auth.service';
import { AlertController, RefresherCustomEvent } from '@ionic/angular';
import { Subject, interval } from 'rxjs';
import { takeUntil, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit, OnDestroy {
  matches: Match[] = [];
  filteredMatches: Match[] = [];
  loading = true;
  username = '';
  error = '';
  searchTerm = '';
  activeFilter = 'todos';
  isDarkMode = false;
  private destroy$ = new Subject<void>();

  constructor(
    private soccerService: SoccerService,
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController,
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) {
    const user = this.authService.getUser();
    this.username = user?.username || 'Usuario';
    
    // Initialize theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    this.applyTheme();
  }

  ngOnInit() {
    this.loadMatches();
    // Refresh matches every 10 seconds to reflect live updates
    interval(10000)
      .pipe(
        takeUntil(this.destroy$),
        switchMap(() => this.soccerService.getMatches())
      )
      .subscribe({
        next: (matches) => {
          this.matches = matches || [];
          this.error = '';
        },
        error: (err) => {
          console.error('Error refreshing matches:', err);
          // Silent fail - keep existing matches
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadMatches() {
    this.loading = true;
    this.error = '';
    this.soccerService.getMatches().subscribe({
      next: (matches) => {
        this.matches = matches || [];
        this.filterMatches();
        this.loading = false;
        if (!matches || matches.length === 0) {
          console.warn('No matches received from API');
        }
      },
      error: async (error) => {
        this.loading = false;
        this.error = 'No se pudieron cargar los partidos. Verifica tu conexión.';
        console.error('Error loading matches:', error);
        console.error('Status:', error.status);
        console.error('Message:', error.message);
        
        // Don't show alert, just display message in UI
        this.matches = [];
        this.filteredMatches = [];
      }
    });
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
    this.filterMatches();
  }

  filterMatches() {
    let filtered = this.matches;

    // Filtrar por búsqueda
    if (this.searchTerm.trim()) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(match =>
        match.homeTeam?.name?.toLowerCase().includes(search) ||
        match.awayTeam?.name?.toLowerCase().includes(search)
      );
    }

    // Filtrar por estado
    switch (this.activeFilter) {
      case 'proximos':
        filtered = filtered.filter(match => match.status === 'pending');
        break;
      case 'enlive':
        filtered = filtered.filter(match => match.status === 'live');
        break;
      case 'finalizados':
        filtered = filtered.filter(match => match.status === 'finished');
        break;
      case 'todos':
      default:
        // No filtrar
        break;
    }

    this.filteredMatches = filtered;
  }

  getLastGoal(match: Match): string {
    if (!match.events || match.events.length === 0) {
      return 'Sin goles';
    }
    
    // Buscar el último gol sin mutar el array original
    let lastGoal = null;
    for (let i = match.events.length - 1; i >= 0; i--) {
      if (match.events[i].type === 'goal') {
        lastGoal = match.events[i];
        break;
      }
    }
    
    if (!lastGoal) {
      return 'Sin goles';
    }

    let playerName = 'Gol';
    if (typeof lastGoal.player === 'string') {
      playerName = lastGoal.player;
    } else if (lastGoal.player && 'name' in lastGoal.player) {
      playerName = lastGoal.player.name;
    }

    return `${playerName} (${lastGoal.minute}')`;
  }

  onRefresh(event: any) {
    this.loadMatches();
    setTimeout(() => {
      (event as RefresherCustomEvent).detail.complete();
    }, 1000);
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'live':
        return 'success';
      case 'finished':
        return 'medium';
      default:
        return 'light';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'pending':
        return 'Próximo';
      case 'live':
        return 'En Vivo';
      case 'finished':
        return 'Finalizado';
      default:
        return status;
    }
  }

  goToMatch(matchId: string) {
    this.router.navigate(['/match', matchId]);
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToLeague() {
    this.router.navigate(['/league']);
  }

  goToRanking() {
    this.router.navigate(['/ranking']);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  goToMyBets() {
    this.router.navigate(['/my-bets']);
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  private applyTheme() {
    const htmlElement = document.documentElement;
    if (this.isDarkMode) {
      htmlElement.classList.add('dark-mode');
    } else {
      htmlElement.classList.remove('dark-mode');
    }
  }
}
