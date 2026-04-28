import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Services } from './pages/services/services';
import { Careers } from './pages/careers/careers';
import { Contact } from './components/contact/contact';
import { Home } from './pages/home/home';

export const routes: Routes = [
      { path: '', component: Home },   // ✅ IMPORTANT

  { path: 'about', component: About },
  { path: 'services', component: Services },
  { path: 'careers', component: Careers },
  {path: 'contact', component:Contact}
];
