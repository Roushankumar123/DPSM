import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.css'],
})
export class HomepageComponent implements OnInit, OnDestroy {
  countdown: { days: number; hours: number; minutes: number; seconds: number } =
    { days: 0, hours: 0, minutes: 0, seconds: 0 };
  private subscription: Subscription = new Subscription();
  isCountdownActive: boolean = false;

  // Donation modal properties
  showDonationModal: boolean = false;
  isScanning: boolean = false;
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  // scanning helpers
  private scanCanvas: HTMLCanvasElement | null = null;
  private scanContext: CanvasRenderingContext2D | null = null;
  private scanInterval: any = null;

  donationData = {
    name: '',
    father: '',
    email: '',
    phone: '',
    amount: null as number | null,
    purpose: '',
    message: '',
  };

  private stream: MediaStream | null = null;

  pujaDetails = [
    {
      title: 'Puja Ceremony',
      date: 'October 10, 2025',
      time: '6:00 AM - 12:00 PM',
      description: 'Sacred Durga Puja ceremony with traditional rituals.',
      image:
        'https://via.placeholder.com/300x200/dc3545/ffffff?text=Puja+Ceremony',
    },
    {
      title: 'Cultural Program',
      date: 'October 12, 2025',
      time: '7:00 PM - 10:00 PM',
      description: 'Traditional dances, music, and performances.',
      image:
        'https://via.placeholder.com/300x200/ffc107/000000?text=Cultural+Program',
    },
    {
      title: 'Prasad Distribution',
      date: 'October 14, 2025',
      time: '5:00 PM - 8:00 PM',
      description: 'Free prasad for all devotees.',
      image:
        'https://via.placeholder.com/300x200/dc3545/ffffff?text=Prasad+Distribution',
    },
  ];

  committeeMembers = [
    {
      name: 'प्रो. विद्या भूषण पांडेय',
      role: 'आचार्य',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'गौरी शंकर सिंह',
      role: 'मुख्य पुजारी',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री राधे सिंह',
      role: 'अध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री राम विलास प्रसाद सिंह',
      role: 'उपाध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'डॉ योगेंद्र सिंह',
      role: 'सचिव',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री संजय सिंह',
      role: 'कोषाध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री राजीव कुमार',
      role: 'ऑनलाइन कोषाध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री पंजाबी सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    }
  ];

  festivalStats = [
    {
      icon: 'fas fa-users fa-3x',
      number: '5000+',
      label: 'Devotees',
      description: 'Community members who participate annually',
      color: '#dc3545'
    },
    {
      icon: 'fas fa-calendar-alt fa-3x',
      number: '10',
      label: 'Days',
      description: 'Of grand celebration and festivities',
      color: '#ffc107'
    },
    {
      icon: 'fas fa-pray fa-3x',
      number: '50+',
      label: 'Years',
      description: 'Of tradition and spiritual celebration',
      color: '#28a745'
    },
    {
      icon: 'fas fa-heart fa-3x',
      number: '100%',
      label: 'Devotion',
      description: 'Commitment to our cultural heritage',
      color: '#6f42c1'
    }
  ];

  testimonials = [
    {
      text: 'Durga Puja at Raghupur Mahsaura is not just a festival, it\'s a spiritual journey that brings our entire community together in devotion and celebration.',
      name: 'रामेश कुमार सिंह',
      role: 'Regular Devotee',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      text: 'The organization and devotion shown by the committee members is truly inspiring. Every year, they make the festival more magnificent than before.',
      name: 'सुनीता देवी',
      role: 'Community Member',
      photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      text: 'Being part of this sacred celebration fills my heart with joy and peace. The cultural performances and rituals are simply divine.',
      name: 'अमित कुमार',
      role: 'Youth Member',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.startCountdown();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private startCountdown(): void {
    // Compute next Durga Puja target date (Oct 10) automatically
    const now = new Date();
    let year = now.getFullYear();
    // Durga Puja approximate date: October 10 (month index 9)
    let targetDate = new Date(year, 9, 10, 0, 0, 0);
    // If the date for this year has already passed, set to next year
    if (targetDate.getTime() <= now.getTime()) {
      targetDate = new Date(year + 1, 9, 10, 0, 0, 0);
    }

    this.subscription = interval(1000).subscribe(() => {
      const nowMs = new Date().getTime();
      const distance = targetDate.getTime() - nowMs;

      if (distance > 0) {
        this.countdown.days = Math.floor(distance / (1000 * 60 * 60 * 24));
        this.countdown.hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        this.countdown.minutes = Math.floor(
          (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        this.countdown.seconds = Math.floor((distance % (1000 * 60)) / 1000);
        this.isCountdownActive = true;
      } else {
        // If somehow passed, compute next year's date
        const nextYear = targetDate.getFullYear() + 1;
        targetDate = new Date(nextYear, 9, 10, 0, 0, 0);
        this.countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        this.isCountdownActive = false;
      }
    });
  }

  onDonate(): void {
    // Implement donation logic
    alert('Redirecting to donation page...');
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Navbar height + some padding
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }

  // Navigate to Events Schedule component
  navigateToEvents(): void {
    this.router.navigate(['/events-schedule']);
  }

  // Donation navigation method
  openDonationModal(): void {
    this.router.navigate(['/donation']);
  }

  closeDonationModal(): void {
    this.showDonationModal = false;
    this.stopScanner();
    document.body.style.overflow = 'auto'; // Restore scrolling
  }

  async startScanner(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }, // Use back camera on mobile
      });

      if (this.videoElement) {
        this.videoElement.nativeElement.srcObject = this.stream;
        this.isScanning = true;

        // ensure video plays
        try { await this.videoElement.nativeElement.play(); } catch {}

        // create offscreen canvas once
        if (!this.scanCanvas) {
          this.scanCanvas = document.createElement('canvas');
          this.scanContext = this.scanCanvas.getContext('2d');
        }

        // start scanning loop
        this.scanInterval = setInterval(() => {
          try {
            const video = this.videoElement.nativeElement;
            const w = video.videoWidth || video.clientWidth;
            const h = video.videoHeight || video.clientHeight;
            if (!w || !h || !this.scanContext || !this.scanCanvas) return;
            this.scanCanvas.width = w;
            this.scanCanvas.height = h;
            this.scanContext.drawImage(video, 0, 0, w, h);
            const imageData = this.scanContext.getImageData(0, 0, w, h);
            const jsQR = (window as any).jsQR;
            if (jsQR) {
              const code = jsQR(imageData.data, w, h);
              if (code && code.data) {
                // Found QR code
                // stop scanner and show result
                this.stopScanner();
                // If contains UPI payload, show friendly message
                const data = code.data as string;
                if (data.toLowerCase().includes('upi')) {
                  alert('UPI QR detected:\n' + data);
                } else {
                  alert('QR code detected:\n' + data);
                }
              }
            }
          } catch (err) {
            console.debug('scan loop error', err);
          }
        }, 300);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions and try again.');
    }
  }

  stopScanner(): void {
    if (this.scanInterval) {
      clearInterval(this.scanInterval);
      this.scanInterval = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.isScanning = false;
  }

  setQuickAmount(amount: number): void {
    this.donationData.amount = amount;
  }

  processDonation(): void {
    if (
      this.donationData.name &&
      this.donationData.father &&
      this.donationData.email &&
      this.donationData.phone &&
      this.donationData.amount &&
      this.donationData.purpose
    ) {
      // Here you would typically send the donation data to your backend
      console.log('Processing donation:', this.donationData);

      // Show success message
      alert(
        `Thank you ${this.donationData.name} for your generous donation of ₹${this.donationData.amount}!\n\nYour contribution will help make Durga Puja 2025 even more special.`
      );

      // Reset form and close modal
      this.donationData = {
        name: '',
        father: '',
        email: '',
        phone: '',
        amount: null,
        purpose: '',
        message: '',
      };
      this.closeDonationModal();
    }
  }
}
