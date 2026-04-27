import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './paciente-form.html',
  styleUrls: ['./paciente-form.css']
})
export class PacienteFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private pacienteService = inject(PacienteService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  pacienteForm!: FormGroup;
  isEditing = signal(false);
  editingId = signal<number | null>(null);
  errorMessage = signal('');

  ngOnInit(): void {
    this.buildForm();
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditing.set(true);
      this.editingId.set(Number(id));
      this.loadPacienteData(Number(id));
    }
  }

  buildForm(): void {
    this.pacienteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      edad: ['', [Validators.required, Validators.min(0), Validators.max(120)]],
      identificacion: ['', [Validators.required, Validators.pattern(/^[0-9]{8,15}$/)]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)]],
      correo: ['', [Validators.required, Validators.email]],
      diagnostico: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  loadPacienteData(id: number): void {
    const paciente = this.pacienteService.getPacienteById(id);
    if (paciente) {
      this.pacienteForm.patchValue({
        nombre: paciente.nombre,
        edad: paciente.edad,
        identificacion: paciente.identificacion,
        telefono: paciente.telefono,
        correo: paciente.correo,
        diagnostico: paciente.diagnostico
      });
    } else {
      this.errorMessage.set('Paciente no encontrado');
    }
  }

  onSubmit(): void {
    if (this.pacienteForm.invalid) {
      this.pacienteForm.markAllAsTouched();
      return;
    }

    const pacienteData = this.pacienteForm.value;

    if (this.isEditing()) {
      this.pacienteService.updatePaciente(this.editingId()!, pacienteData);
      this.router.navigate(['/']);
    } else {
      const success = this.pacienteService.addPaciente(pacienteData);
      if (success) {
        this.router.navigate(['/']);
      } else {
        this.errorMessage.set('No se puede agregar más pacientes. Aforo máximo alcanzado (10)');
      }
    }
  }

  get f() { return this.pacienteForm.controls; }
}