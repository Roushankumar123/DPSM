import { Component, OnInit, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isScrolled: boolean = false;

  navLinks = [
    { path: '', label: 'Home', icon: 'fas fa-home' },
    { path: 'committee-members', label: 'About', icon: 'fas fa-info-circle' },
    { path: 'events-schedule', label: 'Events', icon: 'fas fa-calendar-alt' },
    { path: 'gallery', label: 'Gallery', icon: 'fas fa-images' },
    { path: 'expenditure-details', label: 'Expenditure', icon: 'fas fa-rupee-sign' },
    { path: 'donation', label: 'Donate', icon: 'fas fa-heart' },
  ];

  ngOnInit(): void {
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    this.isScrolled = window.pageYOffset > 50;
  }
}