import { Component } from '@angular/core';

interface Event {
  id: number;
  day: string;
  date: string;
  time: string;
  name: string;
  description: string;
  location: string;
  details: string;
}

@Component({
  selector: 'app-events-schedule',
  templateUrl: './events-schedule.component.html',
  styleUrls: ['./events-schedule.component.css']
})
export class EventsScheduleComponent {
  selectedEvent: Event | null = null;

  events: Event[] = [
    {
      id: 1,
      day: 'Day 1',
      date: 'October 8, 2025',
      time: '6:00 AM - 8:00 AM',
      name: 'Mahalaya',
      description: 'Sacred chanting of Chandi Path',
      location: 'Temple Premises',
      details: 'The auspicious beginning of Durga Puja with traditional Mahalaya chanting. Devotees gather to listen to the sacred verses that mark the start of the festival.'
    },
    {
      id: 2,
      day: 'Day 2',
      date: 'October 9, 2025',
      time: '7:00 AM - 10:00 AM',
      name: 'Bodhon Ceremony',
      description: 'Invocation of Goddess Durga',
      location: 'Main Pandals',
      details: 'The ceremonial invocation where the idol of Goddess Durga is brought to life through sacred rituals and prayers.'
    },
    {
      id: 3,
      day: 'Day 3',
      date: 'October 10, 2025',
      time: '6:00 AM - 12:00 PM',
      name: 'Puja Ceremony',
      description: 'Main worship rituals',
      location: 'All Pandals',
      details: 'The primary puja ceremony with elaborate rituals, offerings, and devotional songs performed by priests.'
    },
    {
      id: 4,
      day: 'Day 4',
      date: 'October 11, 2025',
      time: '7:00 PM - 10:00 PM',
      name: 'Cultural Program',
      description: 'Traditional dances and music',
      location: 'Community Hall',
      details: 'Evening cultural performances featuring traditional Bengali dances, music, and theatrical presentations.'
    },
    {
      id: 5,
      day: 'Day 5',
      date: 'October 12, 2025',
      time: '5:00 PM - 8:00 PM',
      name: 'Prasad Distribution',
      description: 'Free community meal',
      location: 'Temple Grounds',
      details: 'Distribution of blessed prasad to all devotees. A community gathering with traditional Bengali cuisine.'
    },
    {
      id: 6,
      day: 'Day 6',
      date: 'October 13, 2025',
      time: '6:00 AM - 11:00 AM',
      name: 'Sandhi Puja',
      description: 'Special midnight ceremony',
      location: 'Main Temple',
      details: 'The most auspicious ceremony of Durga Puja performed at the junction of Ashtami and Navami.'
    },
    {
      id: 7,
      day: 'Day 7',
      date: 'October 14, 2025',
      time: '4:00 PM - 9:00 PM',
      name: 'Vijaya Dashami',
      description: 'Immersion procession',
      location: 'River Bank',
      details: 'The grand finale with immersion of the idol in the river, accompanied by music, dance, and fireworks.'
    }
  ];

  openModal(event: Event): void {
    this.selectedEvent = event;
  }

  closeModal(): void {
    this.selectedEvent = null;
  }
}