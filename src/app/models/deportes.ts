export const DEPORTES = [
  { valor: 'futbol', nombre: 'Fútbol' },
  { valor: 'baloncesto', nombre: 'Baloncesto' },
  { valor: 'tenis', nombre: 'Tenis' },
];

export function nombreDeporte(valor: string): string {
  return DEPORTES.find((d) => d.valor === valor)?.nombre ?? valor;
}
