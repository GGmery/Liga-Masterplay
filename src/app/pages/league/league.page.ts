import { Component, OnInit } from '@angular/core';
import { Standing, Team } from '../../models';
import { SoccerService } from '../../services/soccer.service';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-league',
  templateUrl: './league.page.html',
  styleUrls: ['./league.page.scss'],
})
export class LeaguePage implements OnInit {
  standings: Standing[] = [];
  teams: Team[] = [];
  selectedTab: 'standings' | 'teams' = 'standings';
  loading = true;

  constructor(
    private soccerService: SoccerService,
    private router: Router,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.soccerService.getStandings().subscribe({
      next: (standings) => {
        this.standings = standings;
        this.loading = false;
      },
      error: async (error) => {
        this.loading = false;
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'No se pudo cargar la clasificación',
          buttons: ['OK']
        });
        await alert.present();
      }
    });

    this.soccerService.getTeams().subscribe({
      next: (teams) => {
        this.teams = teams;
      },
      error: (error) => {
        console.error('Error loading teams', error);
      }
    });
  }

  goToTeam(teamName: string) {
    this.router.navigate(['/team', teamName]);
  }

  onTabChange(tab: 'standings' | 'teams') {
    this.selectedTab = tab;
  }
}
