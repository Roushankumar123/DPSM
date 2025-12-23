import { Component, HostListener } from '@angular/core';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
}

@Component({
  selector: 'app-image-gallery',
  templateUrl: './image-gallery.component.html',
  styleUrls: ['./image-gallery.component.css']
})
export class ImageGalleryComponent {
  images: GalleryImage[] = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=400&h=300&fit=crop',
      alt: 'Durga Idol',
      title: 'Beautiful Durga Idol',
      category: 'Idols'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      alt: 'Cultural Dance',
      title: 'Traditional Dance Performance',
      category: 'Culture'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      alt: 'Festival Lights',
      title: 'Illuminated Pandals',
      category: 'Decorations'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
      alt: 'Devotees',
      title: 'Devotees in Prayer',
      category: 'People'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      alt: 'Drummers',
      title: 'Traditional Drummers',
      category: 'Music'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=400&h=300&fit=crop',
      alt: 'Puja Rituals',
      title: 'Sacred Rituals',
      category: 'Rituals'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      alt: 'Food Stall',
      title: 'Festival Food',
      category: 'Food'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
      alt: 'Community',
      title: 'Community Gathering',
      category: 'Community'
    }
  ];

  filteredImages: GalleryImage[] = [...this.images];
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Idols', 'Culture', 'Decorations', 'People', 'Music', 'Rituals', 'Food', 'Community'];

  // Modal properties
  selectedImage: GalleryImage | null = null;
  currentIndex: number = 0;

  // Touch/swipe properties
  private touchStartX: number = 0;
  private touchEndX: number = 0;

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredImages = [...this.images];
    } else {
      this.filteredImages = this.images.filter(img => img.category === category);
    }
  }

  openModal(image: GalleryImage): void {
    this.selectedImage = image;
    this.currentIndex = this.filteredImages.findIndex(img => img.id === image.id);
  }

  closeModal(): void {
    this.selectedImage = null;
  }

  nextImage(): void {
    if (this.currentIndex < this.filteredImages.length - 1) {
      this.currentIndex++;
      this.selectedImage = this.filteredImages[this.currentIndex];
    }
  }

  prevImage(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.selectedImage = this.filteredImages[this.currentIndex];
    }
  }

  // Touch event handlers for swipe
  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent): void {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  private handleSwipe(): void {
    const swipeThreshold = 50;
    const swipeDistance = this.touchStartX - this.touchEndX;

    if (Math.abs(swipeDistance) > swipeThreshold) {
      if (swipeDistance > 0) {
        // Swipe left - next image
        this.nextImage();
      } else {
        // Swipe right - previous image
        this.prevImage();
      }
    }
  }

  // Keyboard navigation
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (!this.selectedImage) return;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        this.prevImage();
        break;
      case 'ArrowRight':
        event.preventDefault();
        this.nextImage();
        break;
      case 'Escape':
        event.preventDefault();
        this.closeModal();
        break;
    }
  }

  trackByImageId(index: number, image: GalleryImage): number {
    return image.id;
  }
}