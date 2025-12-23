import { Component } from '@angular/core';

interface ExpenditureItem {
  id: number;
  category: string;
  item: string;
  amount: number;
  date: string;
  description: string;
  status: 'paid' | 'pending' | 'approved';
}

@Component({
  selector: 'app-expenditure-details',
  templateUrl: './expenditure-details.component.html',
  styleUrls: ['./expenditure-details.component.css']
})
export class ExpenditureDetailsComponent {
  selectedCategory: string = 'all';
  searchTerm: string = '';

  expenditureData: ExpenditureItem[] = [
    // Puja Ceremony Expenses
    {
      id: 1,
      category: 'puja',
      item: 'Durga Idol Installation',
      amount: 250000,
      date: '2025-10-08',
      description: 'Professional idol installation and setup costs',
      status: 'paid'
    },
    {
      id: 2,
      category: 'puja',
      item: 'Puja Materials',
      amount: 75000,
      date: '2025-10-07',
      description: 'Flowers, incense, lamps, and ritual items',
      status: 'paid'
    },
    {
      id: 3,
      category: 'puja',
      item: 'Priest Services',
      amount: 50000,
      date: '2025-10-08',
      description: 'Payment to head priest and assistants',
      status: 'paid'
    },
    // Cultural Program Expenses
    {
      id: 4,
      category: 'cultural',
      item: 'Dance Troupe Performance',
      amount: 120000,
      date: '2025-10-10',
      description: 'Professional dance performance fees',
      status: 'paid'
    },
    {
      id: 5,
      category: 'cultural',
      item: 'Music System & Sound',
      amount: 80000,
      date: '2025-10-09',
      description: 'PA system, microphones, and sound equipment rental',
      status: 'paid'
    },
    {
      id: 6,
      category: 'cultural',
      item: 'Stage Decoration',
      amount: 45000,
      date: '2025-10-09',
      description: 'Stage setup, lighting, and decorations',
      status: 'paid'
    },
    // Infrastructure Expenses
    {
      id: 7,
      category: 'infrastructure',
      item: 'Pandal Construction',
      amount: 300000,
      date: '2025-09-25',
      description: 'Main pandal construction and materials',
      status: 'paid'
    },
    {
      id: 8,
      category: 'infrastructure',
      item: 'Electrical Work',
      amount: 60000,
      date: '2025-09-28',
      description: 'Electrical wiring and lighting installation',
      status: 'paid'
    },
    {
      id: 9,
      category: 'infrastructure',
      item: 'Generator Rental',
      amount: 35000,
      date: '2025-10-08',
      description: 'Backup power generator for 7 days',
      status: 'paid'
    },
    // Community Services
    {
      id: 10,
      category: 'community',
      item: 'Prasad Distribution',
      amount: 150000,
      date: '2025-10-10',
      description: 'Food and prasad for devotees',
      status: 'paid'
    },
    {
      id: 11,
      category: 'community',
      item: 'Medical Services',
      amount: 25000,
      date: '2025-10-08',
      description: 'First aid station and medical staff',
      status: 'paid'
    },
    {
      id: 12,
      category: 'community',
      item: 'Security Services',
      amount: 40000,
      date: '2025-10-08',
      description: 'Security personnel for crowd management',
      status: 'paid'
    },
    // Marketing & Promotion
    {
      id: 13,
      category: 'marketing',
      item: 'Posters & Banners',
      amount: 30000,
      date: '2025-09-20',
      description: 'Printing and installation of promotional materials',
      status: 'paid'
    },
    {
      id: 14,
      category: 'marketing',
      item: 'Social Media Campaign',
      amount: 15000,
      date: '2025-09-15',
      description: 'Digital marketing and social media promotion',
      status: 'paid'
    },
    // Miscellaneous
    {
      id: 15,
      category: 'misc',
      item: 'Transportation',
      amount: 20000,
      date: '2025-10-08',
      description: 'Vehicle rentals and transportation costs',
      status: 'paid'
    },
    {
      id: 16,
      category: 'misc',
      item: 'Cleaning Services',
      amount: 12000,
      date: '2025-10-14',
      description: 'Post-festival cleanup and maintenance',
      status: 'pending'
    }
  ];

  get filteredExpenditures(): ExpenditureItem[] {
    let filtered = this.expenditureData;

    // Filter by category
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === this.selectedCategory);
    }

    // Filter by search term
    if (this.searchTerm) {
      filtered = filtered.filter(item =>
        item.item.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    return filtered;
  }

  get totalExpenditure(): number {
    return this.filteredExpenditures.reduce((sum, item) => sum + item.amount, 0);
  }

  get categoryTotals(): { [key: string]: number } {
    const totals: { [key: string]: number } = {};
    this.expenditureData.forEach(item => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
    });
    return totals;
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'paid': return 'success';
      case 'pending': return 'warning';
      case 'approved': return 'info';
      default: return 'secondary';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'paid': return 'fas fa-check-circle';
      case 'pending': return 'fas fa-clock';
      case 'approved': return 'fas fa-thumbs-up';
      default: return 'fas fa-question-circle';
    }
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
  }

  onSearchChange(event: any): void {
    this.searchTerm = event.target.value;
  }

  exportToCSV(): void {
    const csvData = this.filteredExpenditures.map(item => ({
      Category: item.category,
      Item: item.item,
      Amount: item.amount,
      Date: item.date,
      Description: item.description,
      Status: item.status
    }));

    const csvContent = 'data:text/csv;charset=utf-8,' +
      'Category,Item,Amount,Date,Description,Status\n' +
      csvData.map(row => `${row.Category},${row.Item},${row.Amount},${row.Date},"${row.Description}",${row.Status}`).join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'durga-puja-expenditure-details.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  getCategoryName(category: string): string {
    const names: { [key: string]: string } = {
      'puja': 'Puja Ceremony',
      'cultural': 'Cultural Programs',
      'infrastructure': 'Infrastructure',
      'community': 'Community Services',
      'marketing': 'Marketing & Promotion',
      'misc': 'Miscellaneous'
    };
    return names[category] || category;
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      'puja': 'fas fa-om',
      'cultural': 'fas fa-music',
      'infrastructure': 'fas fa-tools',
      'community': 'fas fa-users',
      'marketing': 'fas fa-bullhorn',
      'misc': 'fas fa-ellipsis-h'
    };
    return icons[category] || 'fas fa-question';
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'puja': '#dc3545',
      'cultural': '#ffc107',
      'infrastructure': '#28a745',
      'community': '#007bff',
      'marketing': '#6f42c1',
      'misc': '#6c757d'
    };
    return colors[category] || '#6c757d';
  }
}