// Tab / 📖: the book of spells. Lists every hotbar slot (corps weapons + spells) with what a tap and a charged
// cast do; picking a card equips it and closes the book.

export class Spellbook {
  constructor({ onPick, onClose }) {
    this.onPick = onPick;
    this.onClose = onClose;
    const el = document.createElement('div');
    el.id = 'spellbook';
    el.className = 'modal-backdrop hidden';
    el.innerHTML = `
      <div class="book-card">
        <div class="book-head">
          <div>
            <div class="eyebrow">BOOK OF SPELLS</div>
            <h2>法術書</h2>
          </div>
          <div class="book-mana"><span>魔力</span><b class="book-mana-val">100</b></div>
          <button class="book-close" aria-label="關閉">✕</button>
        </div>
        <p class="book-tip"><span class="desk-only"><kbd>左鍵</kbd> 點一下＝快速施法，按住＝集氣強化（最多耗 2 倍魔力）。<kbd>5</kbd>–<kbd>9</kbd> 或滾輪切換。</span><span class="touch-only">點一下攻擊鈕＝快速施法，按住＝集氣強化（最多耗 2 倍魔力）。</span></p>
        <div class="book-section">法術</div>
        <div class="book-grid book-spells"></div>
        <div class="book-section">調查兵團武器</div>
        <div class="book-grid book-weapons"></div>
      </div>
    `;
    document.body.appendChild(el);
    this.el = el;
    el.querySelector('.book-close').addEventListener('click', () => this.onClose());
    el.addEventListener('pointerdown', (e) => {
      if (e.target === el) this.onClose();
    });
  }

  get isOpen() {
    return !this.el.classList.contains('hidden');
  }

  // slots: [{ slot, key, icon, name, color, cost, tap, charge, desc, kind: 'spell' | 'weapon' }]
  open(slots, activeSlot, mana) {
    const spells = this.el.querySelector('.book-spells');
    const weapons = this.el.querySelector('.book-weapons');
    spells.innerHTML = '';
    weapons.innerHTML = '';
    for (const s of slots) {
      const card = document.createElement('button');
      card.className = `book-entry${s.slot === activeSlot ? ' active' : ''}`;
      card.style.setProperty('--b-color', s.color);
      card.innerHTML =
        s.kind === 'spell'
          ? `<div class="be-top"><span class="be-icon">${s.icon}</span><span class="be-key">${s.key}</span></div>
             <div class="be-name">${s.name}</div>
             <div class="be-cost">魔力 ${s.cost}</div>
             <div class="be-line"><b>點</b>${s.tap}</div>
             <div class="be-line"><b>按住</b>${s.charge}</div>`
          : `<div class="be-top"><span class="be-icon">${s.icon}</span><span class="be-key">${s.key}</span></div>
             <div class="be-name">${s.name}</div>
             <div class="be-line">${s.desc}</div>`;
      card.addEventListener('click', () => this.onPick(s.slot));
      (s.kind === 'spell' ? spells : weapons).appendChild(card);
    }
    this.el.querySelector('.book-mana-val').textContent = Math.floor(mana);
    this.el.classList.remove('hidden');
  }

  close() {
    this.el.classList.add('hidden');
  }
}
