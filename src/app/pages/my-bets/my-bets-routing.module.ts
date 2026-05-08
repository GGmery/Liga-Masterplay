import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyBetsPage } from './my-bets.page';

const routes: Routes = [
  {
    path: '',
    component: MyBetsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyBetsPageRoutingModule { }
