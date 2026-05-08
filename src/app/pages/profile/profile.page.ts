import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  user: User | null = null;
  avatarUrl = '';
  avatarSeed = '';
  savedAvatarSeed = '';
  hasUnsavedChanges = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.user = this.authService.getUser();
    if (this.user) {
      this.loadAvatarSeed();
      this.generateAvatar();
    }
  }

  loadAvatarSeed() {
    if (!this.user) return;
    // Cargar seed guardado del localStorage
    const storedSeed = localStorage.getItem(`avatar_seed_${this.user.id}`);
    this.savedAvatarSeed = storedSeed || this.user.username;
    this.avatarSeed = this.savedAvatarSeed;
  }

  generateAvatar() {
    if (!this.user) return;
    // Using DiceBear API for avatar generation
    this.avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${this.avatarSeed}`;
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  refreshAvatar() {
    if (!this.user) return;
    // Generate a new random seed for a different avatar
    const randomSuffix = Math.random().toString(36).substring(7);
    this.avatarSeed = `${this.user.username}-${randomSuffix}`;
    this.hasUnsavedChanges = true;
    this.generateAvatar();
    console.log('Avatar preview with new seed:', this.avatarSeed);
  }

  saveAvatar() {
    if (!this.user) return;
    // Guardar el nuevo seed en localStorage
    localStorage.setItem(`avatar_seed_${this.user.id}`, this.avatarSeed);
    this.savedAvatarSeed = this.avatarSeed;
    this.hasUnsavedChanges = false;
    console.log('Avatar saved:', this.avatarSeed);
  }

  cancelAvatarChange() {
    // Revertir al avatar guardado
    this.avatarSeed = this.savedAvatarSeed;
    this.hasUnsavedChanges = false;
    this.generateAvatar();
    console.log('Avatar change cancelled');
  }
}
