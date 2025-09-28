import { Component } from '@angular/core';
import { CardComponent } from '../../shared/components/card.component';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent, NgFor, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  cards = [
    {
      title: 'Accounts',
      icon: 'fa-solid fa-file-invoice-dollar',
      link: '/accounts',
    },
    {
      title: 'Store',
      icon: 'fa-solid fa-store',
      link: '/store',
    },
    {
      title: 'Tender',
      icon: 'fa-thin fa-wrench-simple',
      link: '/tender',
    },
    {
      title: 'Dam Safety Organisation',
      icon: 'fa-solid fa-shield-virus',
      link: '/damsafety',
    },
    {
      title: 'Quality control',
      icon: 'fa-solid fa-store',
      link: '/qualitycontrol',
    },
    {
      title: 'KRA (key result area)',
      icon: 'fa-thin fa-wrench-simple',
      link: '/kra',
    },
    {
      title: 'प्रापणसूची',
      icon: 'fa-thin fa-wrench-simple',
      link: '/prapanasuchi',
    },
    {
      title: 'सु. प्र. मा सद्यस्थिती',
      icon: 'fa-solid fa-shield-virus',
      link: '/sudurpashchim',
    },
    {
      title: 'Project branch',
      icon: 'fa-solid fa-store',
      link: '/projectbranch',
    },
    {
      title: 'Establishment',
      icon: 'fa-thin fa-wrench-simple',
      link: '/establishment',
    },
  ];

  onCardClick(card: any) {
    alert('Clicked on ' + card.title);
  }
}
