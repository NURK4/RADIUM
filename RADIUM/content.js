/*
 * Мобильная навигация по статьям RADIUM.
 * Добавляет внизу статьи ссылки «← Пред. / ↑ Наверх / След. →»
 * и плавающую кнопку «↑». На десктопе они скрыты через style.css.
 */
(function () {
  'use strict';

  var pages = [
    ['2.htm', 'Явление радиоактивности'],
    ['raspad.html', 'Радиоактивный распад и период полураспада'],
    ['1.html', 'Радий, первый элемент'],
    ['3.html', 'Воздействие на органику'],
    ['5.html', 'Заблуждения'],
    ['4.html', 'Дозиметры'],
    ['6.html', 'Модель атома'],
    ['8.html', 'Открытие видов излучений'],
    ['alfa.html', 'Альфа-излучение'],
    ['beta.html', 'Бета-излучение'],
    ['gamma.html', 'Гамма-излучение'],
    ['sravnenie.html', 'Сравнение видов излучений'],
    ['ioniz.html', 'Ионизирующее и неионизирующее излучение'],
    ['edinicy.html', 'Единицы измерения и дозы'],
    ['vokrug.html', 'Радиация вокруг нас'],
    ['radon.html', 'Радон и естественный фон'],
    ['9.html', 'Допустимая и неприемлемая доза'],
    ['7.html', 'Радиационная безопасность'],
    ['radievye-devushki.html', 'Радиевые девушки и Radithor'],
    ['chernobyl-fukushima.html', 'Чернобыль и Фукусима'],
    ['medicina.html', 'Радиация в медицине'],
    ['slovar.html', 'Словарь терминов'],
    ['dop.html', 'Доп. материалы']
  ];

  var file = '';
  try {
    file = decodeURIComponent((location.pathname.split('/').pop() || '')).toLowerCase();
  } catch (e) {
    file = (location.pathname.split('/').pop() || '').toLowerCase();
  }

  var index = -1;
  for (var i = 0; i < pages.length; i++) {
    if (pages[i][0].toLowerCase() === file) {
      index = i;
      break;
    }
  }
  if (index === -1) return;

  var prevPage = index > 0 ? pages[index - 1] : null;
  var nextPage = index < pages.length - 1 ? pages[index + 1] : null;

  function makeLink(href, text, title) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    if (title) {
      a.title = title;
      a.setAttribute('aria-label', title);
    }
    return a;
  }

  function addSpacer(parent) {
    var span = document.createElement('span');
    span.className = 'pager-spacer';
    parent.appendChild(span);
  }

  function scrollTop(e) {
    if (e) e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  var pager = document.createElement('nav');
  pager.className = 'pager';
  pager.setAttribute('aria-label', 'Навигация по статьям');

  if (prevPage) {
    pager.appendChild(makeLink(prevPage[0], '← Пред.', 'Предыдущая статья: ' + prevPage[1]));
  } else {
    addSpacer(pager);
  }

  var up = makeLink('#top', '↑ Наверх', 'Наверх');
  up.addEventListener('click', scrollTop);
  pager.appendChild(up);

  if (nextPage) {
    pager.appendChild(makeLink(nextPage[0], 'След. →', 'Следующая статья: ' + nextPage[1]));
  } else {
    addSpacer(pager);
  }

  document.body.appendChild(pager);

  var toTop = makeLink('#top', '↑', 'Наверх');
  toTop.className = 'to-top';
  toTop.addEventListener('click', scrollTop);
  document.body.appendChild(toTop);
})();
