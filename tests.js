// Execute no console do navegador depois de carregar index.html
const cases = [
  ['Entrada 07:30 Data 31/12/2026', '2026-12-31', '07:30'],
  ['2027-01-01 08:00', '2027-01-01', '08:00'],
  ['Entrada 08:00 Saída 17:24 Data 17/12/2026', '2026-12-17', '08:00'],
  ['Data: 17/12/2026\nEntrada: 08.15\nSaída: 17.39', '2026-12-17', '08:15'],
  ['Data 17/12/2026 08:00 17:24', null, null]
];
console.assert(MeuPontoTest.exit('07:00') === '16:24');
console.assert(MeuPontoTest.exit('09:00') === '18:24');
for (const [text, date, time] of cases) {
  const result = MeuPontoTest.parseOCR(text);
  console.assert(date ? result.ok && result.date === date && result.time === time : !result.ok, text, result);
}
console.log('Testes de cálculo e interpretação OCR concluídos');
