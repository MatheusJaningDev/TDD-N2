import { vi } from 'vitest';
// Mocks globais úteis para todos os testes
global.mockReq = (body = {}, session = {}) => ({
body,
session,
flash: vi.fn(),
get: vi.fn()
});
global.mockRes = () => {
const res = {};
res.status = vi.fn().mockReturnValue(res);
res.json = vi.fn().mockReturnValue(res);
res.redirect = vi.fn().mockReturnValue(res);
res.render = vi.fn().mockReturnValue(res);
return res;
};
import { describe, it, expect } from 'vitest';
import { validarValorPositivo } from '../src/validacao.js'; // ajuste o caminho para o seu arquivo

describe('Validação de valor negativo', () => {
  it('deve recusar valores negativos lançando erro', () => {
    expect(() => validarValorPositivo(-10)).toThrow('O valor não pode ser negativo');
  });

  it('deve aceitar valores positivos ou zero', () => {
    expect(validarValorPositivo(10)).toBe(true);
  });
});
