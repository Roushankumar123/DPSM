import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './homepage/homepage.component';
import { CommitteeMembersComponent } from './committee-members/committee-members.component';
import { DonationComponent } from './donation/donation.component';
import { EventsComponent } from './events/events.component';
import { EventsScheduleComponent } from './events-schedule/events-schedule.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ImageGalleryComponent } from './image-gallery/image-gallery.component';
import { ExpenditureDetailsComponent } from './expenditure-details/expenditure-details.component';

const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'committee-members', component: CommitteeMembersComponent },
  { path: 'donation', component: DonationComponent },
  { path: 'events', component: EventsComponent },
  { path: 'events-schedule', component: EventsScheduleComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'image-gallery', component: ImageGalleryComponent },
  { path: 'expenditure-details', component: ExpenditureDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
