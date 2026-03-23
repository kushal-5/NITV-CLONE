import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Company {
  name: string;
  address: string;
  icon: string;
  flag: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  activeTab = 'address';
  
  companies: Company[] = [
    {
      name: 'NEW IT VENTURE CORPORATION',
      address: '〒116-0001 Machiya 1-38-16, Arakawa-ku, Tokyo J-Pro Machiya Building 3F',
      icon: '●',
      flag: '🇯🇵'
    },
    {
      name: 'NITV NEPAL LIMITED',
      address: 'Bansbari, Kapan Marg, House no. 151 Near Thai Embassy, Kathmandu, Nepal',
      icon: '📍',
      flag: '🇳🇵'
    },
    {
      name: 'NEW IT VENTURE (INDIA) PVT. LTD.',
      address: 'C9/9401, Vasant Kunj New Delhi 110 070, India',
      icon: '📍',
      flag: '🇮🇳'
    }
  ];

  formData = {
    fullName: '',
    email: '',
    phone: '',
    message: ''
  };

  phone = '+81 3 5650 5430';
  email = 'info@nitv.co.jp';

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  onSubmit(): void {
    console.log('Form submitted:', this.formData);
    // Add your form submission logic here
  }
}
