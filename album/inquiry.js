(() => {
  const form = document.querySelector('#inquiry-form');
  const review = document.querySelector('#inquiry-review');
  const list = review.querySelector('dl');
  const fields = {year:'預計入學年度',birth:'孩子出生年月日',guardian:'家長稱呼',email:'聯絡 Email',phone:'聯絡電話',interest:'我想了解',question:'想先詢問的事'};
  const today = new Date();
  // 台灣學年度從 8 月開始，以民國年標示。
  const firstYear = today.getFullYear() - 1911 - (today.getMonth() < 7 ? 1 : 0);
  for (let year = firstYear; year < firstYear + 4; year++) {
    form.elements.year.add(new Option(`${year} 學年度`));
  }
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
