(() => {
  const form = document.querySelector('#inquiry-form');
  const review = document.querySelector('#inquiry-review');
  const list = review.querySelector('dl');
  const fields = {year:'預計入學年度',birth:'孩子出生年月',guardian:'家長稱呼',email:'聯絡 Email',phone:'聯絡電話',interest:'我想了解',question:'想先詢問的事'};
  function edit() {
    list.replaceChildren(); review.hidden = true; form.hidden = false;
    form.elements.year.focus();
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    list.replaceChildren();
    for (const [name, label] of Object.entries(fields)) {
      const term = document.createElement('dt'); term.textContent = label;
      const detail = document.createElement('dd'); detail.textContent = form.elements[name].value.trim() || '未填';
      list.append(term, detail);
    }
    form.hidden = true; review.hidden = false; document.querySelector('#review-title').focus();
  });
  document.querySelector('#revise').addEventListener('click', edit);
  document.querySelector('#discard').addEventListener('click', () => {form.reset(); edit();});
  form.querySelector('fieldset').disabled = false;
})();
