const samples = {
  Raw: [34, 41, 39, 46, 43, 49, 38, 42, 45],
  'PSA 8': [155, 172, 163, 185, 190, 176, 196, 187, 208],
  'PSA 9': [360, 347, 399, 377, 425, 403, 444, 437, 452]
};
const grade = document.querySelector('select');
function showSales() {
  const prices = samples[grade.value];
  const median = [...prices].sort((a, b) => a - b)[4];
  document.querySelector('output').value = '$' + median;
  const low = Math.min(...prices);
  const range = Math.max(...prices) - low;
  const y = price => 64 - 54 * (price - low) / range;
  const points = prices.map((price, i) => (4 + i * 29) + ',' + y(price)).join(' ');
  document.querySelector('polyline').setAttribute('points', points);
  document.querySelector('#area').setAttribute('d', 'M' + points + ' L236 76H4Z');
  document.querySelector('.chart circle').setAttribute('cy', y(prices[8]));
  document.querySelector('#identity').textContent = 'Jack Miller · ' + grade.value;
  const body = document.querySelector('tbody');
  body.replaceChildren();
  prices.forEach((price, i) => {
    const row = body.insertRow(0);
    row.insertCell().textContent = 'Nov ' + (3 + i * 3) + ', 2026';
    row.insertCell().textContent = '$' + price;
  });
}
grade.onchange = showSales;
document.querySelector('.caption button').onclick = () => document.querySelector('dialog').showModal();
showSales();
