import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bet } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BetService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  placeBet(matchId: string, homeScore: number, awayScore: number): Observable<Bet> {
    return this.http.post<Bet>(`${this.apiUrl}/bets`, {
      matchId,
      homeScore,
      awayScore
    });
  }

  getUserBets(): Observable<Bet[]> {
    return this.http.get<Bet[]>(`${this.apiUrl}/bets`);
  }

  getUserBetsByMatchday(matchday: number): Observable<Bet[]> {
    return this.http.get<Bet[]>(`${this.apiUrl}/bets/matchday/${matchday}`);
  }

  getBetById(id: string): Observable<Bet> {
    return this.http.get<Bet>(`${this.apiUrl}/bets/${id}`);
  }

  getMatchBets(matchId: string): Observable<Bet[]> {
    return this.http.get<Bet[]>(`${this.apiUrl}/matches/${matchId}/bets`);
  }
}
