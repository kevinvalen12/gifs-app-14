import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';
import { GifsModule } from '../gifs/gifs.module';
import { AppRoutingModule } from "src/app/app-routing.module";



@NgModule({
  declarations: [
    SidebarComponent,
    
  ],
  exports: [
    SidebarComponent
  ],
  imports: [
    CommonModule,
    AppRoutingModule
]
})
export class SharedModule { }
