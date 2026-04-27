import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-paciente-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './paciente-lista.html',
  styleUrl: './paciente-lista.css',
})
export class PacienteLista {
  private pacienteService = inject(PacienteService);
  
  pacientes = this.pacienteService.getPacientes();
  totalPacientes = computed(() => this.pacientes().length);
  aforoMaximo = 10;
  aforoRestante = computed(() => this.aforoMaximo - this.totalPacientes());
  isFull = computed(() => this.pacienteService.isFull());

  deletePaciente(id: number): void {
    if (confirm('¿Está seguro de eliminar este paciente?')) {
      this.pacienteService.deletePaciente(id);
    }
  }
}