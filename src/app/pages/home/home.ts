import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Header } from '../../components/header/header';
import { About } from "../../components/about/about";
import { Solution } from "../../components/solution/solution";
import { Choose } from "../../components/choose/choose";
import { Partners } from "../../components/partners/partners";
import { Contact } from "../../components/contact/contact";
import { Footer } from "../../components/footer/footer";
@Component({
  selector: 'app-home',
  imports: [Header, Hero, About, Solution, Choose, Partners, Contact, Footer  ],
  template: `
  <app-header></app-header>
  <app-hero></app-hero>
  <app-about></app-about>
  <app-solution ></app-solution>
  <app-choose></app-choose>
  <app-partners></app-partners>
  <app-contact></app-contact>
  <app-footer></app-footer>
  `,
  styleUrl: './home.css',
})
export class Home {}
