import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { MyBetsPageRoutingModule } from './my-bets-routing.module';
import { MyBetsPage } from './my-bets.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    MyBetsPageRoutingModule
  ],
  declarations: [MyBetsPage]
})
export class MyBetsPageModule {}
