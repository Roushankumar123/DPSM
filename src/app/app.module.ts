import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { EventsComponent } from './events/events.component';
import { GalleryComponent } from './gallery/gallery.component';
import { DonationComponent } from './donation/donation.component';
import { FooterComponent } from './footer/footer.component';
import { HomepageComponent } from './homepage/homepage.component';
import { CommitteeMembersComponent } from './committee-members/committee-members.component';
import { EventsScheduleComponent } from './events-schedule/events-schedule.component';
import { ImageGalleryComponent } from './image-gallery/image-gallery.component';
import { ExpenditureDetailsComponent } from './expenditure-details/expenditure-details.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    EventsComponent,
    GalleryComponent,
    DonationComponent,
    FooterComponent,
    HomepageComponent,
    CommitteeMembersComponent,
    EventsScheduleComponent,
    ImageGalleryComponent,
    ExpenditureDetailsComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
