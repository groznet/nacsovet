// Новогодний снегопад. Отключается параметром snow = false в hugo.toml.
(() => {
    // Не анимируем, если пользователь просил уменьшить движение
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    // Поверх шапки (z-index 1000), но клики проходят сквозь снег
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1100';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // Одна заранее нарисованная шестилучевая снежинка
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const s = sprite.getContext('2d');
    s.translate(32, 32);
    s.strokeStyle = '#8fbce6';
    s.lineWidth = 4;
    s.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
        s.beginPath();
        s.moveTo(0, 0); s.lineTo(0, -28);
        s.moveTo(0, -16); s.lineTo(-8, -24);
        s.moveTo(0, -16); s.lineTo(8, -24);
        s.stroke();
        s.rotate(Math.PI / 3);
    }

    let width, height, flakes = [];
    const random = (min, max) => min + Math.random() * (max - min);

    const createFlake = (y) => {
        const crystal = Math.random() < 0.3;
        const size = crystal ? random(10, 20) : random(3, 7);
        return {
            x: random(0, width), y, size, crystal,
            speed: 15 + size * 3,          // пикселей в секунду: крупные падают быстрее
            swing: random(8, 25),
            phase: random(0, Math.PI * 2),
            angle: random(0, Math.PI * 2),
            spin: random(-0.6, 0.6),
            alpha: random(0.5, 0.9)
        };
    };

    const resize = () => {
        const dpr = window.devicePixelRatio || 1;
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Меньше снежинок на узких экранах
        const count = Math.min(90, Math.round(width / 16));
        while (flakes.length < count) flakes.push(createFlake(random(0, height)));
        flakes.length = count;
    };

    let last = performance.now();
    const frame = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        ctx.clearRect(0, 0, width, height);

        flakes.forEach((f, i) => {
            f.y += f.speed * dt;
            f.phase += dt;
            f.angle += f.spin * dt;
            if (f.y > height + f.size) flakes[i] = f = createFlake(-f.size);

            const x = f.x + Math.sin(f.phase) * f.swing;
            ctx.globalAlpha = f.alpha;
            if (f.crystal) {
                ctx.save();
                ctx.translate(x, f.y);
                ctx.rotate(f.angle);
                ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
                ctx.restore();
            } else {
                ctx.beginPath();
                ctx.arc(x, f.y, f.size / 2, 0, Math.PI * 2);
                ctx.fillStyle = '#a9cbea';
                ctx.fill();
            }
        });
        requestAnimationFrame(frame);
    };

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(frame);
})();
