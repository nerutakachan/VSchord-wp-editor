(() => {
  'use strict';
  const { sections, entries } = window.developmentGuide;
  const search = document.getElementById('dev-search');
  const sectionNav = document.getElementById('dev-sections');
  const category = document.getElementById('dev-category');
  const results = document.getElementById('dev-results');
  const count = document.getElementById('dev-count');
  const status = document.getElementById('dev-status');
  const expand = document.getElementById('dev-expand');
  let currentSection = '';
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const normalize = value => String(value).normalize('NFKC').toLowerCase();
  const haystack = entry => normalize(Object.values(entry).flat(Infinity).join(' '));
  const matches = entries.map(entry => ({ entry, text: haystack(entry) }));
  function copyCommand(command, button) {
    // クリップボードAPIはHTTPS/localhost等で利用可能。file:等のための代替も用意。
    async function copy() {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(command);
          return true;
        }
      } catch (_) { /* 下の代替処理へ */ }
      const field = make('textarea');
      field.value = command;
      field.style.cssText = 'position:fixed;left:-9999px;top:0;min-height:0';
      document.body.append(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { /* 手動コピー案内 */ }
      field.remove();
      button.focus();
      return ok;
    }
    copy().then(ok => {
      button.textContent = ok ? 'コピー済み' : 'コピーできません';
      status.textContent = ok ? 'コマンドをコピーしました。' : 'コピーできませんでした。コードを選択して手動でコピーしてください。';
      window.setTimeout(() => { button.textContent = 'コピー'; }, 1800);
    });
  }
  function commandBlock(command) {
    const box = make('div', 'dev-command');
    const code = make('code', '', command);
    const button = make('button', '', 'コピー');
    button.type = 'button';
    button.setAttribute('aria-label', `${command} をコピー`);
    button.addEventListener('click', () => copyCommand(command, button));
    box.append(code, button);
    return box;
  }
  function headingText(parent, title, value) {
    if (!value) return;
    parent.append(make('h3', '', title), make('p', '', value));
  }
  function goToEntry(title) {
    const target = entries.find(entry => entry.title === title);
    if (!target) { search.value = title; setSection(''); return; }
    search.value = '';
    setSection(target.section);
    search.value = title;
    render();
    const node = [...results.querySelectorAll('details')].find(el => el.dataset.title === title);
    if (node) { node.open = true; node.scrollIntoView({ block: 'nearest' }); node.querySelector('summary').focus(); }
  }
  function renderEntry(entry) {
    const item = make('details', 'dev-entry');
    item.dataset.title = entry.title;
    const summary = make('summary');
    summary.append(make('span', 'dev-entry-title', entry.title), make('span', 'dev-tag', entry.category));
    if (entry.caution) summary.append(make('span', 'dev-tag dev-tag-warning', '注意あり'));
    summary.append(make('span', 'dev-description', entry.description));
    item.append(summary);
    const detail = make('div', 'dev-detail');
    headingText(detail, '概要・使い方', entry.detail);
    headingText(detail, '事前に必要なもの', entry.prerequisites);
    if (entry.commands?.length) {
      detail.append(make('h3', '', entry.section === 'デスクトップ開発' || entry.section === 'Web開発' ? 'コマンド例（方式・設定に応じて実行）' : 'コマンド'));
      entry.commands.forEach(command => detail.append(commandBlock(command)));
    }
    if (entry.steps?.length) {
      detail.append(make('h3', '', '実行手順'));
      const list = make('ol');
      entry.steps.forEach(([label, instruction]) => {
        const li = make('li', 'dev-step');
        li.append(make('strong', '', label));
        // 説明文やキーボード操作はコマンドとしてコピーしない。
        if (/^(?:git |npm |python |\.\\\.venv\\)/.test(instruction)) li.append(commandBlock(instruction));
        else li.append(make('p', '', instruction));
        list.append(li);
      });
      detail.append(list);
    }
    headingText(detail, 'VS Code・画面操作', entry.gui);
    if (entry.caution) detail.append(make('div', 'dev-caution', `注意：${entry.caution}`));
    if (entry.related?.length) {
      detail.append(make('h3', '', '関連項目'));
      const related = make('div', 'dev-related');
      entry.related.forEach(title => {
        const button = make('button', '', title);
        button.type = 'button';
        button.addEventListener('click', () => goToEntry(title));
        related.append(button);
      });
      detail.append(related);
    }
    if (entry.source) {
      const link = make('a', 'dev-source', '公式ドキュメント ↗');
      link.href = entry.source;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      detail.append(link);
    }
    item.append(detail);
    return item;
  }
  function render() {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const filtered = matches.filter(({ entry, text }) => (!currentSection || entry.section === currentSection) && (!category.value || category.value === entry.category) && words.every(word => text.includes(word)));
    results.replaceChildren();
    count.textContent = `${filtered.length}件 / 全${entries.length}件`;
    if (!filtered.length) results.append(make('p', 'dev-empty', '該当する項目がありません。検索語や分類を変更してください。'));
    else {
      const fragment = document.createDocumentFragment();
      filtered.forEach(({ entry }) => fragment.append(renderEntry(entry)));
      results.append(fragment);
    }
    expand.textContent = 'すべて展開';
    expand.disabled = !filtered.length;
  }
  function setSection(section) {
    currentSection = section;
    [...sectionNav.children].forEach(button => button.setAttribute('aria-pressed', String(button.dataset.section === section)));
    category.replaceChildren(new Option('すべての分類', ''));
    const categories = [...new Set(entries.filter(e => !section || e.section === section).map(e => e.category))];
    categories.forEach(name => category.add(new Option(name, name)));
    render();
  }
  ['', ...sections].forEach(section => {
    const button = make('button', '', section || 'すべて');
    button.type = 'button';
    button.dataset.section = section;
    button.addEventListener('click', () => setSection(section));
    sectionNav.append(button);
  });
  search.addEventListener('input', render);
  category.addEventListener('change', render);
  document.getElementById('dev-clear').addEventListener('click', () => { search.value = ''; setSection(''); search.focus(); });
  expand.addEventListener('click', () => {
    const items = [...results.querySelectorAll('details')];
    const open = items.some(item => !item.open);
    items.forEach(item => { item.open = open; });
    expand.textContent = open ? 'すべて閉じる' : 'すべて展開';
  });
  results.addEventListener('toggle', () => {
    const items = [...results.querySelectorAll('details')];
    expand.textContent = items.length && items.every(item => item.open) ? 'すべて閉じる' : 'すべて展開';
  }, true);
  setSection('');
})();
