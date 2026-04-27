import { Routes } from '@angular/router';
import { PacienteLista } from './components/paciente-lista/paciente-lista';
import { PacienteFormComponent } from './components/paciente-form/paciente-form';

export const routes: Routes = [
  { path: '', component: PacienteLista },
  { path: 'nuevo', component: PacienteFormComponent },
  { path: 'editar/:id', component: PacienteFormComponent },
  { path: '**', redirectTo: '' }
];