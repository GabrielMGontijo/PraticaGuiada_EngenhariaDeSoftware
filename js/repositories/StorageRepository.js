import { STORAGE_KEY, initialData } from '../models/initialData.js';

// Camada de dados: único módulo responsável pelo acesso ao localStorage.
export class StorageRepository {
  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : structuredClone(initialData);
    } catch (error) {
      return JSON.parse(JSON.stringify(initialData));
    }
  }

  save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}
