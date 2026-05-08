import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MatchDetailPageRoutingModule } from './match-detail-routing.module';
import { MatchDetailPage } from './match-detail.page';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    IonicModule,
    MatchDetailPageRoutingModule
  ],
  declarations: [MatchDetailPage]
})
export class MatchDetailPageModule {}
