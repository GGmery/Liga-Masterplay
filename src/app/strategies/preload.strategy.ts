import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of, timer } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PriorityPreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Preload auth routes (login, register) immediately
    if (route.data && route.data['preload']) {
      return load();
    }

    // Preload other routes after 2 seconds
    return timer(2000).pipe(mergeMap(() => load()));
  }
}
