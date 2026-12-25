// Recorded sales of the 1888 Allen & Ginter N28 Mike "King" Kelly, December 2023 to
// December 2026, rounded to the dollar.
const samples = {
  'PSA 1': [['Jun 11, 2024', 2247], ['Aug 2, 2024', 2501], ['Dec 2, 2024', 2381], ['Mar 24, 2025', 2226], ['Mar 26, 2026', 2300]],
  'PSA 2': [['Feb 7, 2024', 4600], ['Aug 1, 2025', 4245], ['Nov 26, 2026', 4500]],
  'PSA 3': [['Feb 9, 2024', 5600], ['Oct 1, 2026', 5500], ['Oct 13, 2026', 5250]],
  'PSA 4': [['Apr 15, 2024', 4550], ['Jul 18, 2026', 6600], ['Sep 18, 2026', 5793]]
};
const grade = document.querySelector('select');
const dollars = price => '$' + Math.round(price).toLocaleString('en-US');
function showSales() {
  const sales = samples[grade.value];
  const prices = sales.map(sale => sale[1]);
  const sorted = [...prices].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  const median = (sorted[Math.ceil(middle) - 1] + sorted[Math.floor(middle)]) / 2;
  document.querySelector('output').value = dollars(median);
  document.querySelector('#count').textContent = sales.length + ' recorded sales';
  const low = sorted[0];
  const range = sorted[sorted.length - 1] - low;
  const y = price => 64 - 54 * (price - low) / range;
  const step = 232 / (prices.length - 1);
  const points = prices.map((price, i) => (4 + i * step) + ',' + y(price)).join(' ');
  document.querySelector('polyline').setAttribute('points', points);
  document.querySelector('#area').setAttribute('d', 'M' + points + ' L236 76H4Z');
  document.querySelector('.chart circle').setAttribute('cy', y(prices[prices.length - 1]));
  document.querySelector('#identity').textContent = '1888 Allen & Ginter N28 King Kelly · ' + grade.value;
  const body = document.querySelector('tbody');
  body.replaceChildren();
  sales.forEach(([date, price]) => {
    const row = body.insertRow(0);
    row.insertCell().textContent = date;
    row.insertCell().textContent = dollars(price);
  });
}
grade.onchange = showSales;
document.querySelector('.caption button').onclick = () => document.querySelector('dialog').showModal();
showSales();
