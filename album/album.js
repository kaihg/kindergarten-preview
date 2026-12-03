(() => {
  const pages = [['about.html', '關於我們'], ['admissions.html', '預約參訪'], ['environment.html', '環境介紹'], ['learning.html', '教學特色']];
  const current = location.pathname.split('/').pop() || 'index.html';
  const links = pages.map(([file, name]) => `<a href="${file}"${current === file ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  document.querySelector('.site-head').innerHTML = `<div class="wrap head-inner"><a class="album-brand" href="index.html" aria-label="小蝸牛幼兒園首頁"><img src="../assets/brand/little-snail-preschool-logo.png" width="184" height="43" alt="小蝸牛幼兒園 CASA Preschool"></a><nav class="page-links" aria-label="主要導覽">${links}</nav><button class="album-line" type="button" aria-haspopup="dialog">加入 LINE 詢問</button></div>`;
  const home = current === 'index.html';
  const address = '臺中市西屯區福林里福科路658巷9弄7號';
  const footerLink = home
    ? `<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent('小蝸牛幼兒園 ' + address)}">在 Google 地圖查看位置 →</a>`
    : '<a href="admissions.html">入學與參觀資訊 →</a>';
  document.querySelector('.site-foot').innerHTML = `<div class="wrap foot-inner"><div><strong>台中市私立小蝸牛幼兒園</strong><p>${address}</p>${home ? '<p>聯絡電話：<a href="tel:0424615129">(04)2461-5129</a></p>' : ''}</div>${footerLink}</div><dialog class="contact-dialog" aria-labelledby="contact-title"><h2 id="contact-title">LINE 尚未開放</h2><p>園方的正式加好友連結尚未提供。你可以先閱讀<a href="admissions.html">入學與參觀資訊</a>。</p><form method="dialog"><button class="button">關閉</button></form></dialog>`;
  const dialog = document.querySelector('.contact-dialog');
  document.querySelector('.album-line').addEventListener('click', () => dialog.showModal());
})();
