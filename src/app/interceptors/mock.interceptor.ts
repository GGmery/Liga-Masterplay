import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, delay, throwError } from 'rxjs';
import { AuthResponse } from '../models';

interface RegisteredUser {
  id: string;
  username: string;
  email: string;
  password: string;
  points: number;
  correctBets: number;
  totalBets: number;
  createdAt: string;
}

@Injectable()
export class MockInterceptor implements HttpInterceptor {
  // Almacenar usuarios registrados en memoria
  private registeredUsers: RegisteredUser[] = [
    {
      id: '1',
      username: 'Juan123',
      email: 'juan@bets.com',
      password: 'Segura123!',
      points: 150,
      correctBets: 8,
      totalBets: 15,
      createdAt: new Date().toISOString()
    }
  ];

  constructor() {
    // Cargar usuarios desde localStorage
    this.loadUsersFromLocalStorage();
  }

  private loadUsersFromLocalStorage() {
    try {
      const storedUsers = localStorage.getItem('registeredUsers');
      if (storedUsers) {
        this.registeredUsers = JSON.parse(storedUsers);
      }
    } catch (error) {
      console.error('Error loading users from localStorage:', error);
    }
  }

  private saveUsersToLocalStorage() {
    try {
      localStorage.setItem('registeredUsers', JSON.stringify(this.registeredUsers));
    } catch (error) {
      console.error('Error saving users to localStorage:', error);
    }
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const url = req.url.toLowerCase();

    // Mock para registro
    if (url.includes('/register') && req.method === 'POST') {
      // Validar que el usuario no exista
      if (this.registeredUsers.find(u => u.username === req.body.username)) {
        const errorResponse = new HttpErrorResponse({
          error: { message: 'El usuario ya existe' },
          status: 400,
          statusText: 'Bad Request'
        });
        return throwError(() => errorResponse).pipe(delay(300));
      }
      
      // Validar que el email no exista
      if (this.registeredUsers.find(u => u.email === req.body.email)) {
        const errorResponse = new HttpErrorResponse({
          error: { message: 'Este email ya está registrado' },
          status: 400,
          statusText: 'Bad Request'
        });
        return throwError(() => errorResponse).pipe(delay(300));
      }
      
      const newUser: RegisteredUser = {
        id: Math.random().toString(),
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        points: 0,
        correctBets: 0,
        totalBets: 0,
        createdAt: new Date().toISOString()
      };
      
      // Guardar el usuario registrado
      this.registeredUsers.push(newUser);
      this.saveUsersToLocalStorage();
      
      const mockResponse: AuthResponse = {
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          points: 0,
          correctBets: 0,
          totalBets: 0,
          createdAt: newUser.createdAt
        },
        token: 'mock_token_' + Math.random().toString(36).substr(2, 9)
      };
      return of(new HttpResponse({ status: 200, body: mockResponse })).pipe(delay(300));
    }

    // Mock para login
    if (url.includes('/login') && req.method === 'POST') {
      const user = this.registeredUsers.find(u => u.username === req.body.username);
      
      if (user && user.password === req.body.password) {
        const mockResponse: AuthResponse = {
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            points: user.points,
            correctBets: user.correctBets,
            totalBets: user.totalBets,
            createdAt: user.createdAt
          },
          token: 'mock_token_' + Math.random().toString(36).substr(2, 9)
        };
        return of(new HttpResponse({ status: 200, body: mockResponse })).pipe(delay(300));
      } else {
        const errorResponse = new HttpErrorResponse({
          error: { message: 'Usuario o contraseña incorrectos' },
          status: 401,
          statusText: 'Unauthorized'
        });
        return throwError(() => errorResponse).pipe(delay(300));
      }
    }

    // Mock para matches - con más variedad
    if (url.includes('/matches') && req.method === 'GET' && !url.includes('/details')) {
      const mockMatches = [
        {
          id: '1',
          matchday: 1,
          homeTeam: { name: 'Real Madrid', badge: 'assets/real_madrid.png', code: 'RMA', strength: 95, id: '1' },
          awayTeam: { name: 'Barcelona', badge: 'assets/fc_barcelona.png', code: 'FCB', strength: 93, id: '2' },
          homeScore: 2,
          awayScore: 1,
          status: 'finished',
          startTime: '2026-05-03T20:00:00Z',
          events: [
            { id: '1', matchId: '1', type: 'goal', minute: 22, player: 'Rodrygo', team: { name: 'Real Madrid', badge: 'assets/real_madrid.png', code: 'RMA', strength: 95, id: '1' } },
            { id: '2', matchId: '1', type: 'goal', minute: 45, player: 'Bellingham', team: { name: 'Real Madrid', badge: 'assets/real_madrid.png', code: 'RMA', strength: 95, id: '1' } },
            { id: '3', matchId: '1', type: 'goal', minute: 67, player: 'Lewandowski', team: { name: 'Barcelona', badge: 'assets/fc_barcelona.png', code: 'FCB', strength: 93, id: '2' } }
          ]
        },
        {
          id: '2',
          matchday: 1,
          homeTeam: { name: 'Atlético Madrid', badge: 'assets/atletico.png', code: 'ATM', strength: 88, id: '3' },
          awayTeam: { name: 'Valencia', badge: 'assets/valencia.png', code: 'VAL', strength: 78, id: '4' },
          homeScore: 0,
          awayScore: 0,
          status: 'pending',
          startTime: '2026-05-10T18:30:00Z',
          events: []
        },
        {
          id: '3',
          matchday: 1,
          homeTeam: { name: 'Sevilla', badge: 'assets/sevilla.png', code: 'SEV', strength: 80, id: '5' },
          awayTeam: { name: 'Real Sociedad', badge: 'assets/real_sociedad.png', code: 'RSO', strength: 82, id: '6' },
          homeScore: 1,
          awayScore: 2,
          status: 'finished',
          startTime: '2026-05-04T19:00:00Z',
          events: [
            { id: '1', matchId: '3', type: 'goal', minute: 15, player: 'En-Nesyri', team: { name: 'Sevilla', badge: 'assets/sevilla.png', code: 'SEV', strength: 80, id: '5' } },
            { id: '2', matchId: '3', type: 'goal', minute: 38, player: 'Oyarzábal', team: { name: 'Real Sociedad', badge: 'assets/real_sociedad.png', code: 'RSO', strength: 82, id: '6' } },
            { id: '3', matchId: '3', type: 'goal', minute: 73, player: 'Kubo', team: { name: 'Real Sociedad', badge: 'assets/real_sociedad.png', code: 'RSO', strength: 82, id: '6' } }
          ]
        },
        {
          id: '4',
          matchday: 1,
          homeTeam: { name: 'Villarreal', badge: 'assets/villarreal.png', code: 'VIL', strength: 79, id: '7' },
          awayTeam: { name: 'Betis', badge: 'assets/betis.png', code: 'BET', strength: 76, id: '8' },
          homeScore: 3,
          awayScore: 1,
          status: 'finished',
          startTime: '2026-05-02T21:00:00Z',
          events: [
            { id: '1', matchId: '4', type: 'goal', minute: 12, player: 'Pino', team: { name: 'Villarreal', badge: 'assets/villarreal.png', code: 'VIL', strength: 79, id: '7' } },
            { id: '2', matchId: '4', type: 'goal', minute: 31, player: 'Moreno', team: { name: 'Villarreal', badge: 'assets/villarreal.png', code: 'VIL', strength: 79, id: '7' } },
            { id: '3', matchId: '4', type: 'goal', minute: 52, player: 'Ruiz García', team: { name: 'Villarreal', badge: 'assets/villarreal.png', code: 'VIL', strength: 79, id: '7' } },
            { id: '4', matchId: '4', type: 'goal', minute: 88, player: 'Adekunle', team: { name: 'Betis', badge: 'assets/betis.png', code: 'BET', strength: 76, id: '8' } }
          ]
        },
        {
          id: '5',
          matchday: 1,
          homeTeam: { name: 'Osasuna', badge: 'assets/osasuna.png', code: 'OSA', strength: 74, id: '9' },
          awayTeam: { name: 'Celta Vigo', badge: 'assets/celta.png', code: 'CEL', strength: 73, id: '10' },
          homeScore: 0,
          awayScore: 0,
          status: 'pending',
          startTime: '2026-05-11T17:00:00Z',
          events: []
        },
        {
          id: '6',
          matchday: 1,
          homeTeam: { name: 'Girona', badge: 'assets/girona.png', code: 'GIR', strength: 75, id: '11' },
          awayTeam: { name: 'Rayo Vallecano', badge: 'assets/rayo.png', code: 'RAY', strength: 72, id: '12' },
          homeScore: 2,
          awayScore: 0,
          status: 'finished',
          startTime: '2026-05-01T20:30:00Z',
          events: [
            { id: '1', matchId: '6', type: 'goal', minute: 29, player: 'Artem Dovbyk', team: { name: 'Girona', badge: 'assets/girona.png', code: 'GIR', strength: 75, id: '11' } },
            { id: '2', matchId: '6', type: 'goal', minute: 65, player: 'Asprilla', team: { name: 'Girona', badge: 'assets/girona.png', code: 'GIR', strength: 75, id: '11' } }
          ]
        },
        {
          id: '7',
          matchday: 1,
          homeTeam: { name: 'Alaves', badge: 'assets/alaves.png', code: 'ALA', strength: 70, id: '13' },
          awayTeam: { name: 'Las Palmas', badge: 'assets/las_palmas.png', code: 'LPA', strength: 68, id: '14' },
          homeScore: 0,
          awayScore: 0,
          status: 'pending',
          startTime: '2026-05-12T16:00:00Z',
          events: []
        },
        {
          id: '8',
          matchday: 1,
          homeTeam: { name: 'Mallorca', badge: 'assets/mallorca.png', code: 'MAL', strength: 71, id: '15' },
          awayTeam: { name: 'Cadiz', badge: 'assets/cadiz.png', code: 'CAD', strength: 67, id: '16' },
          homeScore: 1,
          awayScore: 1,
          status: 'finished',
          startTime: '2026-04-30T19:30:00Z',
          events: [
            { id: '1', matchId: '8', type: 'goal', minute: 18, player: 'Rodríguez', team: { name: 'Mallorca', badge: 'assets/mallorca.png', code: 'MAL', strength: 71, id: '15' } },
            { id: '2', matchId: '8', type: 'goal', minute: 82, player: 'Perea', team: { name: 'Cadiz', badge: 'assets/cadiz.png', code: 'CAD', strength: 67, id: '16' } }
          ]
        }
      ];
      
      // Check if requesting a specific match by ID
      const matchIdMatch = url.match(/\/matches\/(\d+)/);
      if (matchIdMatch && matchIdMatch[1]) {
        const matchId = matchIdMatch[1];
        const foundMatch = mockMatches.find(m => m.id === matchId);
        if (foundMatch) {
          return of(new HttpResponse({ status: 200, body: foundMatch })).pipe(delay(100));
        }
      }
      
      // Otherwise return all matches sorted by start time
      mockMatches.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
      return of(new HttpResponse({ status: 200, body: mockMatches })).pipe(delay(100));
    }

    // Mock para standings
    if (url.includes('/standings') && req.method === 'GET') {
      const mockStandings = [
        { position: 1, team: { name: 'Real Madrid', badge: 'assets/real_madrid.png', code: 'RMA', strength: 95, id: '1' }, 
          games: 38, wins: 28, draws: 5, losses: 5, points: 89 },
        { position: 2, team: { name: 'Barcelona', badge: 'assets/fc_barcelona.png', code: 'FCB', strength: 93, id: '2' }, 
          games: 38, wins: 26, draws: 6, losses: 6, points: 84 },
        { position: 3, team: { name: 'Atlético Madrid', badge: 'assets/atletico.png', code: 'ATM', strength: 88, id: '3' }, 
          games: 38, wins: 24, draws: 7, losses: 7, points: 79 }
      ];
      return of(new HttpResponse({ status: 200, body: mockStandings })).pipe(delay(100));
    }

    // PRIMERO: Mock para plantillas de equipos (MÁS ESPECÍFICO)
    if (url.includes('/teams/') && url.includes('/players') && req.method === 'GET') {
      const teamNameMatch = url.match(/\/teams\/([^/]+)\/players/);
      if (teamNameMatch && teamNameMatch[1]) {
        const teamName = decodeURIComponent(teamNameMatch[1]);
        console.log('Loading players for team:', teamName);
        
        // Base de datos de jugadores por equipo
        const playersByTeam: { [key: string]: any[] } = {
          'real madrid': [
            { id: 'rm1', name: 'Thibaut Courtois', number: 1, position: 'Portero', goals: 0, teamId: '1' },
            { id: 'rm2', name: 'Antonio Rüdiger', number: 3, position: 'Defensa', goals: 2, teamId: '1' },
            { id: 'rm3', name: 'Éder Militão', number: 5, position: 'Defensa', goals: 3, teamId: '1' },
            { id: 'rm4', name: 'Nacho Fernández', number: 6, position: 'Defensa', goals: 1, teamId: '1' },
            { id: 'rm5', name: 'Jude Bellingham', number: 8, position: 'Centrocampista', goals: 8, teamId: '1' },
            { id: 'rm6', name: 'Luka Modrić', number: 10, position: 'Centrocampista', goals: 2, teamId: '1' },
            { id: 'rm7', name: 'Vinícius Júnior', number: 20, position: 'Delantero', goals: 15, teamId: '1' },
            { id: 'rm8', name: 'Rodrygo', number: 11, position: 'Delantero', goals: 12, teamId: '1' },
            { id: 'rm9', name: 'Kylian Mbappé', number: 9, position: 'Delantero', goals: 18, teamId: '1' }
          ],
          'barcelona': [
            { id: 'fcb1', name: 'Marc-André ter Stegen', number: 1, position: 'Portero', goals: 0, teamId: '2' },
            { id: 'fcb2', name: 'Gerard Piqué', number: 3, position: 'Defensa', goals: 1, teamId: '2' },
            { id: 'fcb3', name: 'Balde', number: 4, position: 'Defensa', goals: 0, teamId: '2' },
            { id: 'fcb4', name: 'Sergio Busquets', number: 5, position: 'Centrocampista', goals: 1, teamId: '2' },
            { id: 'fcb5', name: 'Pedri', number: 8, position: 'Centrocampista', goals: 5, teamId: '2' },
            { id: 'fcb6', name: 'Gavi', number: 6, position: 'Centrocampista', goals: 3, teamId: '2' },
            { id: 'fcb7', name: 'Robert Lewandowski', number: 9, position: 'Delantero', goals: 19, teamId: '2' },
            { id: 'fcb8', name: 'Raphinha', number: 11, position: 'Delantero', goals: 10, teamId: '2' },
            { id: 'fcb9', name: 'Ferran Torres', number: 14, position: 'Delantero', goals: 8, teamId: '2' }
          ],
          'atlético madrid': [
            { id: 'atm1', name: 'Jan Oblak', number: 1, position: 'Portero', goals: 0, teamId: '3' },
            { id: 'atm2', name: 'José María Giménez', number: 3, position: 'Defensa', goals: 2, teamId: '3' },
            { id: 'atm3', name: 'Reinildo', number: 4, position: 'Defensa', goals: 0, teamId: '3' },
            { id: 'atm4', name: 'Axel Witsel', number: 5, position: 'Centrocampista', goals: 1, teamId: '3' },
            { id: 'atm5', name: 'Koke', number: 6, position: 'Centrocampista', goals: 3, teamId: '3' },
            { id: 'atm6', name: 'Antoine Griezmann', number: 8, position: 'Delantero', goals: 11, teamId: '3' },
            { id: 'atm7', name: 'Álvaro Morata', number: 9, position: 'Delantero', goals: 14, teamId: '3' },
            { id: 'atm8', name: 'Rodrigo De Paul', number: 10, position: 'Centrocampista', goals: 4, teamId: '3' }
          ]
        };

        const players = playersByTeam[teamName.toLowerCase()] || [];
        console.log('Found players:', players.length);
        return of(new HttpResponse({ status: 200, body: players })).pipe(delay(100));
      }
    }

    // SEGUNDO: Mock para obtener un equipo por nombre
    const teamWithNameMatch = url.match(/\/teams\/([^/?]+)$/);
    if (teamWithNameMatch && req.method === 'GET') {
      const teamName = decodeURIComponent(teamWithNameMatch[1]);
      console.log('Looking for team:', teamName);
      
      const allTeams = [
        { id: '1', name: 'Real Madrid', code: 'RMA', badge: 'assets/real_madrid.png', strength: 95 },
        { id: '2', name: 'Barcelona', code: 'FCB', badge: 'assets/fc_barcelona.png', strength: 93 },
        { id: '3', name: 'Atlético Madrid', code: 'ATM', badge: 'assets/atletico.png', strength: 88 }
      ];

      const foundTeam = allTeams.find(t => t.name.toLowerCase() === teamName.toLowerCase());
      if (foundTeam) {
        console.log('Team found:', foundTeam);
        return of(new HttpResponse({ status: 200, body: foundTeam })).pipe(delay(100));
      } else {
        console.log('Team not found for:', teamName);
        return throwError(() => new HttpErrorResponse({
          error: { message: 'Equipo no encontrado' },
          status: 404,
          statusText: 'Not Found'
        })).pipe(delay(100));
      }
    }

    // TERCERO: Mock para teams (lista general)
    if (url.includes('/teams') && req.method === 'GET' && !url.includes('/players')) {
      const mockTeams = [
        { id: '1', name: 'Real Madrid', code: 'RMA', badge: 'assets/real_madrid.png', strength: 95, players: [] },
        { id: '2', name: 'Barcelona', code: 'FCB', badge: 'assets/fc_barcelona.png', strength: 93, players: [] },
        { id: '3', name: 'Atlético Madrid', code: 'ATM', badge: 'assets/atletico.png', strength: 88, players: [] }
      ];
      return of(new HttpResponse({ status: 200, body: mockTeams })).pipe(delay(100));
    }

    // Mock para leaderboard
    if (url.includes('/leaderboard') && req.method === 'GET') {
      const mockLeaderboard = [
        { position: 1, username: 'Juan123', points: 450, correctBets: 28, totalBets: 38 },
        { position: 2, username: 'TestUser', points: 350, correctBets: 22, totalBets: 32 },
        { position: 3, username: 'Admin', points: 300, correctBets: 20, totalBets: 30 }
      ];
      return of(new HttpResponse({ status: 200, body: mockLeaderboard })).pipe(delay(100));
    }

    // Mock para bets - si es GET devolver array vacío
    if (url.includes('/bets') && req.method === 'GET') {
      return of(new HttpResponse({ status: 200, body: [] })).pipe(delay(100));
    }

    // Mock para messages/chat
    if (url.includes('/messages') && req.method === 'GET') {
      return of(new HttpResponse({ status: 200, body: [] })).pipe(delay(100));
    }

    // Pasar otras solicitudes al servidor real
    return next.handle(req);
  }
}
