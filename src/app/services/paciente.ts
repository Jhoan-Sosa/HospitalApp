import { Injectable, signal, WritableSignal } from '@angular/core';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root',
})
export class PacienteService {
  private pacientesSignal: WritableSignal<Paciente[]> = signal([]);
  private nextId = 1;

  getPacientes() {
    return this.pacientesSignal.asReadonly();
  }

  getPacientesCount(): number {
    return this.pacientesSignal().length;
  }

  isFull(): boolean {
    return this.pacientesSignal().length >= 10;
  }

  addPaciente(paciente: Omit<Paciente, 'id'>): boolean {
    if (this.isFull()) {
      return false;
    }
    const newPaciente = { ...paciente, id: this.nextId++ };
    this.pacientesSignal.update(lista => [...lista, newPaciente]);
    return true;
  }

  updatePaciente(id: number, data: Omit<Paciente, 'id'>): boolean {
    const index = this.pacientesSignal().findIndex(p => p.id === id);
    if (index === -1) return false;
    
    const updated = { ...this.pacientesSignal()[index], ...data };
    this.pacientesSignal.update(lista => {
      const newList = [...lista];
      newList[index] = updated;
      return newList;
    });
    return true;
  }

  deletePaciente(id: number): void {
    this.pacientesSignal.update(lista => lista.filter(p => p.id !== id));
  }

  getPacienteById(id: number): Paciente | undefined {
    return this.pacientesSignal().find(p => p.id === id);
  }
}