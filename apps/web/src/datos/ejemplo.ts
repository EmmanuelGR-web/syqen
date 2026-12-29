export const tareasDeEjemplo = [
  { id: 'parcial', minutos: 45 },
  { id: 'luz', minutos: 10 },
  { id: 'turno', minutos: 5 },
  { id: 'compras', minutos: 15 },
] as const;

export const agendaDeEjemplo = [
  { id: 'clase', desde: '10:00', hasta: '12:00', lugar: 'aula' },
  { id: 'almuerzo', desde: '13:00', hasta: '14:00', lugar: null },
  { id: 'gimnasio', desde: '19:30', hasta: '20:30', lugar: null },
] as const;
