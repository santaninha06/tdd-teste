import { describe, it, expect, beforeEach } from 'vitest';
import {
  validateTitle,
  createTask,
  addTask,
  toggleTask,
  removeTask,
  filterTasks,
  countTasks,
  countCompleted,
  countPending,
  resetId
} from '../src/taskManager.js';


describe('validateTitle', () => {
  it('deve validar título válido', () => {
    expect(validateTitle('Estudar')).toBe(true);
  });

  it('deve retornar false para vazio', () => {
    expect(validateTitle('')).toBe(false);
  });
});

describe('createTask', () => {
  beforeEach(() => resetId());

  it('deve criar tarefa corretamente', () => {
    const task = createTask('Estudar');

    expect(task.title).toBe('Estudar');
    expect(task.completed).toBe(false);
  });
});


describe('addTask', () => {
  beforeEach(() => resetId());

  it('deve adicionar tarefa', () => {
    const tasks = addTask([], 'Nova');

    expect(tasks.length).toBe(1);
  });

  it('deve lançar erro', () => {
    expect(() => addTask([], '')).toThrow();
  });
});


describe('toggleTask', () => {
  it('deve alternar completed', () => {
    const task = { id: 1, title: 'Teste', completed: false };

    const result = toggleTask(task);

    expect(result.completed).toBe(true);
  });

  it('deve ser imutável', () => {
    const task = { id: 1, title: 'Teste', completed: false };

    const result = toggleTask(task);

    expect(result).not.toBe(task);
  });
});


describe('removeTask', () => {
  it('deve remover tarefa', () => {
    const tasks = [
      { id: 1, title: 'A', completed: false },
      { id: 2, title: 'B', completed: false }
    ];

    const result = removeTask(tasks, 1);

    expect(result.length).toBe(1);
  });
});


describe('filterTasks', () => {
  it('deve filtrar concluídas', () => {
    const tasks = [
      { completed: true },
      { completed: false }
    ];

    const result = filterTasks(tasks, 'completed');

    expect(result.length).toBe(1);
  });
});


describe('countTasks', () => {
  it('deve contar total', () => {
    expect(countTasks([{}, {}])).toBe(2);
  });
});

describe('countCompleted', () => {
  it('deve contar concluídas', () => {
    const tasks = [
      { completed: true },
      { completed: false }
    ];

    expect(countCompleted(tasks)).toBe(1);
  });
});

describe('countPending', () => {
  it('deve contar pendentes', () => {
    const tasks = [
      { completed: true },
      { completed: false }
    ];

    expect(countPending(tasks)).toBe(1);
  });
});