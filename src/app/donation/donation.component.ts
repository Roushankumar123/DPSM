import { Component } from '@angular/core';

@Component({
  selector: 'app-donation',
  templateUrl: './donation.component.html',
  styleUrls: ['./donation.component.css']
})
export class DonationComponent {
  selectedAmount: number = 0;
  customAmount: number = 0;

  quickDonate(amount: number): void {
    this.selectedAmount = amount;
    this.processDonation(amount);
  }

  customDonate(): void {
    if (this.customAmount >= 10) {
      this.processDonation(this.customAmount);
    } else {
      alert('Minimum donation amount is ₹10');
    }
  }

  private processDonation(amount: number): void {
    // Here you would integrate with payment gateway
    alert(`Thank you for your generous donation of ₹${amount}!\n\nYou will be redirected to the payment gateway.`);

    // For demo purposes, you can integrate with:
    // - Razorpay
    // - PayU
    // - Stripe
    // - Or any UPI payment service
  }

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      // Show success message
      this.showCopySuccess();
    }).catch(err => {
      console.error('Failed to copy: ', err);
      // Fallback for older browsers
      this.fallbackCopyTextToClipboard(text);
    });
  }

  private showCopySuccess(): void {
    // You can implement a toast notification here
    alert('Copied to clipboard!');
  }

  private fallbackCopyTextToClipboard(text: string): void {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      this.showCopySuccess();
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
  }
}