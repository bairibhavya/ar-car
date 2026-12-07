const search = document.querySelector('#search');
const groups = Array.from(document.querySelectorAll('.group'));
const result = document.querySelector('#result');
const select = document.querySelector('select');
function updateCatalogue() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const group of groups) {
    const category = group.querySelector('h2').textContent.toLowerCase();
    const rows = Array.from(group.querySelectorAll('li'));
    for (const row of rows) {
      const product = row.querySelector('strong').textContent.toLowerCase();
      row.hidden = !product.includes(query) && !category.includes(query);
      if (!row.hidden) count++;
    }
    group.hidden = rows.every(row => row.hidden);
    select.querySelector('option[value="'+group.id+'"]').disabled = group.hidden;
  }
  select.value = '';
  result.textContent = query ? (count ? count+' matching products' : 'No matching products. Try a different product name.') : '';
}
search.addEventListener('input', updateCatalogue);
