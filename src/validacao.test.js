import { describe, it, expect } from 'vitest';
import { validarValorPositivo } from './validacao.js';

describe('Validação de valor negativo', () => {
  it('deve recusar valores negativos lançando erro', () => {
    expect(() => validarValorPositivo(-10)).toThrow('O valor não pode ser negativo');
  });

  it('deve aceitar valores positivos ou zero', () => {
    expect(validarValorPositivo(10)).toBe(true);
  });
});
