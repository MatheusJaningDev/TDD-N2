export function validarValorPositivo(valor) {
  if (typeof valor !== 'number' || valor < 0) {
    throw new Error('O valor não pode ser negativo');
  }
  return true;
}
