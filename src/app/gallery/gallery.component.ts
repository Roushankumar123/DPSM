import { Component, OnInit } from '@angular/core';

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
  category: string;
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  activeFilter: string = 'all';
  selectedImage: GalleryImage | null = null;
  currentImageIndex: number = 0;

  galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: 'assets/images/dp1.jpeg',
      title: 'Divine Durga Idol',
      description: 'The magnificent idol of Goddess Durga adorned with traditional decorations',
      category: 'puja'
    },
    {
      id: 2,
      src: 'assets/images/dp2.jpeg',
      title: 'Cultural Dance Performance',
      description: 'Traditional dance performances showcasing our rich cultural heritage',
      category: 'cultural'
    },
    {
      id: 3,
      src: 'assets/images/dp3.jpeg',
      title: 'Community Feast',
      description: 'Delicious prasad distribution for all devotees',
      category: 'community'
    },
    {
      id: 4,
      src: 'assets/images/dp4.jpeg',
      title: 'Puja Rituals',
      description: 'Sacred puja ceremonies performed with devotion',
      category: 'puja'
    },
    {
      id: 5,
      src: 'assets/images/dp5.jpeg',
      title: 'Festival Decorations',
      description: 'Beautiful pandal decorations and lighting arrangements',
      category: 'puja'
    },
    {
      id: 6,
      src: 'assets/images/dp6.jpeg',
      title: 'Devotees Gathering',
      description: 'Large gathering of devotees participating in the celebrations',
      category: 'community'
    },
    {
      id: 7,
      src: 'assets/images/dp7.jpeg',
      title: 'Traditional Music',
      description: 'Classical music performances during the festival',
      category: 'cultural'
    },
    {
      id: 8,
      src: 'assets/images/roshu.jpeg',
      title: 'Flower Arrangements',
      description: 'Beautiful floral decorations and offerings',
      category: 'puja'
    },
    {
      id: 9,
      src: 'assets/images/dp1.jpeg',
      title: 'Family Celebrations',
      description: 'Families celebrating together during Durga Puja',
      category: 'community'
    }
  ];

  get filteredImages(): GalleryImage[] {
    if (this.activeFilter === 'all') {
      return this.galleryImages;
    }
    return this.galleryImages.filter(image => image.category === this.activeFilter);
  }

  ngOnInit(): void {
  }

  filterGallery(category: string): void {
    this.activeFilter = category;
  }

  openLightbox(image: GalleryImage): void {
    this.selectedImage = image;
    this.currentImageIndex = this.galleryImages.findIndex(img => img.id === image.id);
  }

  closeLightbox(): void {
    this.selectedImage = null;
  }

  navigateImage(direction: number): void {
    if (!this.selectedImage) return;

    this.currentImageIndex += direction;

    if (this.currentImageIndex < 0) {
      this.currentImageIndex = this.galleryImages.length - 1;
    } else if (this.currentImageIndex >= this.galleryImages.length) {
      this.currentImageIndex = 0;
    }

    this.selectedImage = this.galleryImages[this.currentImageIndex];
  }
}