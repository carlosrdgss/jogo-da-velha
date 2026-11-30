// Placar da sessão: conta vitórias de X, de O e empates.

export function novoPlacar() {
  return { X: 0, O: 0, empate: 0 };
}

export function registrarResultado(placar, estado) {
  if (estado.vencedor) return { ...placar, [estado.vencedor]: placar[estado.vencedor] + 1 };
  if (estado.empate) return { ...placar, empate: placar.empate + 1 };
  return placar;
}

// Aproveitamento (%) de um jogador na sessão: vitórias / partidas encerradas,
// arredondado para inteiro. Sem partidas encerradas, o aproveitamento é 0.
export function aproveitamento(placar, jogador) {
  const total = placar.X + placar.O + placar.empate;
  if (total === 0) return 0;
  return Math.round((placar[jogador] / total) * 100);
}
