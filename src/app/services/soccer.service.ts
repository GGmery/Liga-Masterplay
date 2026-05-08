import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Match, Team, Standing, Player, LeaderboardEntry } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SoccerService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Matches endpoints
  getMatches(): Observable<Match[]> {
    return this.http.get<Match[]>(`${this.apiUrl}/matches`);
  }

  getMatchById(id: string): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/matches/${id}`);
  }

  getMatchDetails(id: string): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/matches/${id}/details`);
  }

  // League endpoints
  getStandings(): Observable<Standing[]> {
    return this.http.get<Standing[]>(`${this.apiUrl}/league/standings`);
  }

  getLeague(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/league`);
  }

  // Teams endpoints
  getTeams(): Observable<Team[]> {
    return this.http.get<Team[]>(`${this.apiUrl}/teams`);
  }

  getTeamByName(name: string): Observable<Team> {
    return this.http.get<Team>(`${this.apiUrl}/teams/${name}`);
  }

  // Players endpoints
  getTeamPlayers(teamName: string): Observable<Player[]> {
    return this.http.get<Player[]>(`${this.apiUrl}/teams/${teamName}/players`);
  }

  // Leaderboard endpoints
  getLeaderboard(): Observable<LeaderboardEntry[]> {
    return this.http.get<LeaderboardEntry[]>(`${this.apiUrl}/leaderboard`);
  }

  getTopPlayers(): Observable<LeaderboardEntry[]> {
    return this.http.get<LeaderboardEntry[]>(`${this.apiUrl}/leaderboard/top`);
  }
}
