import { Component, OnInit } from '@angular/core';
import { Bet } from '../../models';
import { BetService } from '../../services/bet.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-my-bets',
  templateUrl: './my-bets.page.html',
  styleUrls: ['./my-bets.page.scss'],
})
export class MyBetsPage implements OnInit {
  bets: Bet[] = [];
  loading = true;
  selectedFilter: 'all' | 'pending' | 'won' | 'lost' = 'all';

  constructor(
    private betService: BetService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadBets();
  }

  loadBets() {
    this.loading = true;
    this.betService.getUserBets().subscribe({
      next: (bets) => {
        this.bets = bets;
        this.loading = false;
      },
      error: async (error) => {
        this.loading = false;
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'No se pudieron cargar tus apuestas',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  getFilteredBets(): Bet[] {
    if (this.selectedFilter === 'all') {
      return this.bets;
    }
    return this.bets.filter(bet => bet.status === this.selectedFilter);
  }

  getStatusBadgeColor(status: string): string {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'won':
        return 'success';
      case 'lost':
        return 'danger';
      default:
        return 'medium';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'won':
        return 'Ganada';
      case 'lost':
        return 'Perdida';
      default:
        return status;
    }
  }

  getTotalPoints(): number {
    return this.getFilteredBets().reduce((sum, bet) => sum + bet.points, 0);
  }

  getWonBetsCount(): number {
    return this.bets.filter(bet => bet.status === 'won').length;
  }

  getLostBetsCount(): number {
    return this.bets.filter(bet => bet.status === 'lost').length;
  }

  getPendingBetsCount(): number {
    return this.bets.filter(bet => bet.status === 'pending').length;
  }
}
