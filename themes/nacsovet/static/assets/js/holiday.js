// Новогоднее украшение верхней панели: гирлянда и поздравление.
// Показывается само каждый год с 15 декабря по 14 января (старый Новый год) по дате посетителя.
// Вне этого периода на страницу ничего не добавляется.
(() => {
    const bar = document.querySelector('[data-topbar]');
    if (!bar) return;

    const now = new Date();
    const month = now.getMonth(); // 0 = январь, 11 = декабрь
    const day = now.getDate();
    const december = month === 11 && day >= 15;
    const january = month === 0 && day <= 14;
    if (!december && !january) return;

    const style = document.createElement('style');
    style.textContent = `
        .holiday-garland { position: absolute; left: 0; right: 0; top: 100%; z-index: 1; display: flex; overflow: hidden; height: 16px; pointer-events: none; }
        .holiday-garland span { position: relative; flex: 1 0 28px; color: #f87171; }
        .holiday-garland span:nth-child(4n+2) { color: #fbbf24; }
        .holiday-garland span:nth-child(4n+3) { color: #34d399; }
        .holiday-garland span:nth-child(4n)   { color: #60a5fa; }
        /* провод */
        .holiday-garland span::before { content: ''; position: absolute; left: 0; right: 0; top: -5px; height: 8px; border-bottom: 1px solid #64748b; border-radius: 0 0 50% 50%; }
        /* лампочка */
        .holiday-garland span::after { content: ''; position: absolute; left: calc(50% - 3px); top: 3px; width: 6px; height: 9px; border-radius: 50%; background: currentColor; box-shadow: 0 0 6px 1px currentColor; animation: holiday-blink 1.6s ease-in-out infinite alternate; }
        .holiday-garland span:nth-child(even)::after { animation-delay: -1.6s; }
        @keyframes holiday-blink { from { opacity: 1; } to { opacity: 0.35; } }
        @media (prefers-reduced-motion: reduce) { .holiday-garland span::after { animation: none; } }
    `;
    document.head.appendChild(style);

    const garland = document.createElement('div');
    garland.className = 'holiday-garland';
    garland.setAttribute('aria-hidden', 'true');
    bar.style.position = 'relative';
    bar.appendChild(garland);

    // Лампочек столько, сколько нужно на всю ширину экрана
    const fill = () => {
        const count = Math.ceil(bar.clientWidth / 28);
        while (garland.children.length < count) garland.appendChild(document.createElement('span'));
    };
    window.addEventListener('resize', fill);
    fill();

    const contacts = bar.querySelector('[data-topbar-contacts]');
    if (contacts) {
        const greeting = document.createElement('span');
        greeting.className = 'font-semibold text-secondary whitespace-nowrap';
        greeting.textContent = december ? '🎄 С наступающим!' : '🎄 С Новым годом!';
        contacts.prepend(greeting);
    }
})();
