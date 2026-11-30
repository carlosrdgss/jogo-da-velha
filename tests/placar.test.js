import { describe, it, expect } from 'vitest';
import { novoPlacar, aproveitamento } from '../src/placar.js';

describe('aproveitamento', () => {
  it('é 0 quando nenhuma partida terminou', () => {
    expect(aproveitamento(novoPlacar(), 'X')).toBe(0);
  });

  it('divide as vitórias pelo total de partidas, empates incluídos', () => {
    const placar = { X: 2, O: 1, empate: 1 };
    expect(aproveitamento(placar, 'X')).toBe(50);
    expect(aproveitamento(placar, 'O')).toBe(25);
  });

  it('arredonda para o inteiro mais próximo', () => {
    expect(aproveitamento({ X: 2, O: 1, empate: 0 }, 'X')).toBe(67);
  });
});
