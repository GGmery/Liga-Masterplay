import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TeamDetailPageRoutingModule } from './team-detail-routing.module';
import { TeamDetailPage } from './team-detail.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    TeamDetailPageRoutingModule
  ],
  declarations: [TeamDetailPage]
})
export class TeamDetailPageModule {}
