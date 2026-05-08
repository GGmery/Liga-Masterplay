import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Match, ChatMessage } from '../../models';
import { SoccerService } from '../../services/soccer.service';
import { BetService } from '../../services/bet.service';
import { ChatService } from '../../services/chat.service';
import { AlertController, LoadingController } from '@ionic/angular';
import { Subject, interval } from 'rxjs';
import { takeUntil, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-match-detail',
  templateUrl: './match-detail.page.html',
  styleUrls: ['./match-detail.page.scss'],
})
export class MatchDetailPage implements OnInit, OnDestroy {
  match: Match | null = null;
  betForm!: FormGroup;
  chatMessages: ChatMessage[] = [];
  newMessageText = '';
  loading = true;
  showChat = false;
  standings: any[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private soccerService: SoccerService,
    private betService: BetService,
    private chatService: ChatService,
    private fb: FormBuilder,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) {
    this.createBetForm();
  }

  ngOnInit() {
    this.loadMatch();
    this.loadStandings();
  }

  ngOnDestroy() {
    this.chatService.stopPolling();
    this.destroy$.next();
    this.destroy$.complete();
  }

  createBetForm() {
    this.betForm = this.fb.group({
      homeScore: [0, [Validators.required, Validators.min(0), Validators.max(10)]],
      awayScore: [0, [Validators.required, Validators.min(0), Validators.max(10)]]
    });
  }

  loadMatch() {
    const matchId = this.route.snapshot.paramMap.get('id');
    if (!matchId) return;

    this.soccerService.getMatchById(matchId).subscribe({
      next: (match) => {
        this.match = match;
        this.loading = false;
        // Start polling for live updates
        this.startLiveUpdates(matchId);
        // Load chat if match is live or finished
        if (match.status === 'live' || match.status === 'finished') {
          this.startChatPolling(matchId);
        }
      },
      error: async (error) => {
        this.loading = false;
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'No se pudo cargar el partido',
          buttons: [
            {
              text: 'OK',
              handler: () => this.router.navigate(['/dashboard'])
            }
          ]
        });
        await alert.present();
      }
    });
  }

  private startLiveUpdates(matchId: string) {
    interval(10000)
      .pipe(
        takeUntil(this.destroy$),
        switchMap(() => this.soccerService.getMatchById(matchId))
      )
      .subscribe(match => {
        this.match = match;
      });
  }

  private startChatPolling(matchId: string) {
    this.chatService.startPolling(matchId, interval(5000))
      .pipe(takeUntil(this.destroy$))
      .subscribe(messages => {
        this.chatMessages = messages;
      });
  }

  canBet(): boolean {
    return this.match?.status === 'pending' && !this.loading;
  }

  async placeBet() {
    if (this.betForm.invalid || !this.match) return;

    const loading = await this.loadingController.create({
      message: 'Registrando apuesta...'
    });
    await loading.present();

    const { homeScore, awayScore } = this.betForm.value;

    this.betService.placeBet(this.match.id, homeScore, awayScore).subscribe({
      next: async (bet) => {
        await loading.dismiss();
        const alert = await this.alertController.create({
          header: 'Apuesta Registrada',
          message: `Tu pronóstico: ${this.match!.homeTeam.name} ${homeScore} - ${awayScore} ${this.match!.awayTeam.name}`,
          buttons: ['OK']
        });
        await alert.present();
        this.betForm.reset({ homeScore: 0, awayScore: 0 });
      },
      error: async (error) => {
        await loading.dismiss();
        const alert = await this.alertController.create({
          header: 'Error',
          message: error.error?.message || 'No se pudo registrar la apuesta',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  async sendMessage() {
    if (!this.newMessageText.trim() || !this.match) return;

    this.chatService.sendMessage(this.match.id, this.newMessageText).subscribe({
      next: () => {
        this.newMessageText = '';
      },
      error: async (error) => {
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'No se pudo enviar el mensaje',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  toggleChat() {
    this.showChat = !this.showChat;
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  // Get only goal events
  getGoalEvents() {
    if (!this.match?.events) return [];
    return this.match.events.filter(event => event.type === 'goal').sort((a, b) => b.minute - a.minute);
  }

  // Get score at the moment of a goal event
  getScoreAtEvent(event: any): string {
    if (!this.match) return '0-0';
    
    // Calculate score up to this event minute
    const goalsBeforeEvent = (this.match.events || [])
      .filter(e => e.type === 'goal' && e.minute <= event.minute)
      .sort((a, b) => a.minute - b.minute);

    let homeScore = 0;
    let awayScore = 0;

    for (const goal of goalsBeforeEvent) {
      if (goal.team?.id === this.match.homeTeam?.id) {
        homeScore++;
      } else {
        awayScore++;
      }
    }

    return `${homeScore}-${awayScore}`;
  }

  // Check if team is one of the match teams
  isTeamInMatch(team: any): boolean {
    if (!this.match) return false;
    return team.id === this.match.homeTeam?.id || team.id === this.match.awayTeam?.id;
  }

  // Load standings from service
  loadStandings() {
    this.soccerService.getStandings().subscribe({
      next: (standings) => {
        this.standings = standings;
      }
    });
  }
}
