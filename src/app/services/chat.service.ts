import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, interval } from 'rxjs';
import { ChatMessage } from '../models';
import { environment } from '../../environments/environment';
import { switchMap, shareReplay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = environment.apiUrl;
  private currentMatchId: string | null = null;
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  public messages$ = this.messagesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getMessages(matchId: string): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.apiUrl}/messages/${matchId}`);
  }

  sendMessage(matchId: string, message: string): Observable<ChatMessage> {
    return this.http.post<ChatMessage>(`${this.apiUrl}/messages`, {
      matchId,
      message
    });
  }

  startPolling(matchId: string, interval$: Observable<number> = interval(5000)): Observable<ChatMessage[]> {
    this.currentMatchId = matchId;
    return interval$.pipe(
      switchMap(() => this.getMessages(matchId)),
      tap(messages => this.messagesSubject.next(messages)),
      shareReplay(1)
    );
  }

  stopPolling(): void {
    this.currentMatchId = null;
    this.messagesSubject.next([]);
  }

  getCurrentMessages(): ChatMessage[] {
    return this.messagesSubject.value;
  }
}
