import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Styles } from './pages/styles/styles';
import { Schedule } from './pages/schedule/schedule';
import { Teachers } from './pages/teachers/teachers';
import { Contacts } from './pages/contacts/contacts';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'styles', component: Styles },
  { path: 'schedule', component: Schedule },
  { path: 'teachers', component: Teachers },
  { path: 'contacts', component: Contacts }
];