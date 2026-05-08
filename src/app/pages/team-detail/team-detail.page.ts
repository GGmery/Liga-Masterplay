import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Team, Player } from '../../models';
import { SoccerService } from '../../services/soccer.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-team-detail',
  templateUrl: './team-detail.page.html',
  styleUrls: ['./team-detail.page.scss'],
})
export class TeamDetailPage implements OnInit {
  team: Team | null = null;
  players: Player[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private soccerService: SoccerService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadTeam();
  }

  loadTeam() {
    const teamName = this.route.snapshot.paramMap.get('name');
    if (!teamName) return;

    this.soccerService.getTeamByName(teamName).subscribe({
      next: (team) => {
        this.team = team;
        this.loadPlayers(teamName);
      },
      error: async (error) => {
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'No se pudo cargar el equipo',
          buttons: [
            {
              text: 'OK',
              handler: () => this.router.navigate(['/league'])
            }
          ]
        });
        await alert.present();
      }
    });
  }

  loadPlayers(teamName: string) {
    this.soccerService.getTeamPlayers(teamName).subscribe({
      next: (players) => {
        this.players = players.sort((a, b) => b.goals - a.goals);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading players', error);
        this.loading = false;
      }
    });
  }

  getTopScorers(limit: number = 5): Player[] {
    return this.players.slice(0, limit);
  }

  goBack() {
    this.router.navigate(['/league']);
  }
}
