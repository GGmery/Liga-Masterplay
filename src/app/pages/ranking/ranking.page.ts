import { Component, OnInit } from '@angular/core';
import { LeaderboardEntry } from '../../models';
import { SoccerService } from '../../services/soccer.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-ranking',
  templateUrl: './ranking.page.html',
  styleUrls: ['./ranking.page.scss'],
})
export class RankingPage implements OnInit {
  leaderboard: LeaderboardEntry[] = [];
  loading = true;

  constructor(
    private soccerService: SoccerService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadLeaderboard();
  }

  loadLeaderboard() {
    this.loading = true;
    this.soccerService.getLeaderboard().subscribe({
      next: (entries) => {
        this.leaderboard = entries;
        this.loading = false;
      },
      error: async (error) => {
        this.loading = false;
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'No se pudo cargar el ranking',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  getMedalIcon(rank: number): string {
    switch (rank) {
      case 1:
        return 'medal';
      case 2:
        return 'ribbon';
      case 3:
        return 'trophy';
      default:
        return '';
    }
  }

  getMedalColor(rank: number): string {
    switch (rank) {
      case 1:
        return 'warning';
      case 2:
        return 'light';
      case 3:
        return 'danger';
      default:
        return '';
    }
  }
}
