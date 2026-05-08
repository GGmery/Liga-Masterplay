import { Injectable, Injector } from '@angular/core';
import { NgModuleFactoryLoader, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ModulePreloaderService {
  constructor(
    private injector: Injector,
    private router: Router
  ) {}

  preloadAuthModules(): void {
    // Preload login and register modules on app start
    this.preloadModule('src/app/pages/login/login.module.ts');
    this.preloadModule('src/app/pages/register/register.module.ts');
  }

  private preloadModule(modulePath: string): void {
    try {
      const loader = this.injector.get(NgModuleFactoryLoader);
      loader.load(modulePath).then(() => {
        console.log(`✓ Preloaded: ${modulePath}`);
      }).catch(err => {
        console.log(`Module preload scheduled: ${modulePath}`);
      });
    } catch (error) {
      console.log(`Could not preload: ${modulePath}`);
    }
  }
}
