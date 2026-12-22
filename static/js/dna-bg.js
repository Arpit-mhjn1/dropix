/**
 * Shared 3D molecular B-DNA background renderer for Dropix.
 * Renders depth-sorted Klein Blue, Graphite, and Pearl spheres on a canvas.
 */
window.initDropixDnaBg = function initDropixDnaBg(options) {
    const config = Object.assign({
        canvasId: 'dna-bg-canvas',
        anchorId: null,
        startYRatio: 0.22,
        endYRatio: 0.84,
        maxRadius: 130,
        speed: 0.0055
    }, options || {});

    const canvas = document.getElementById(config.canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let phase = 0.55;
    let sprites = [];

    function isDarkMode() {
        return document.body.classList.contains('dark') || document.documentElement.classList.contains('dark');
    }

    function mulberry32(seed) {
        return function () {
            let t = (seed += 0x6D2B79F5);
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function createSphereSprite(theme) {
        const size = 96;
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const cx = size / 2;
        const cy = size / 2;
        const r = size * 0.46;

        g.save();
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.clip();

        if (theme.occlusion) {
            const occ = g.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
            occ.addColorStop(0, theme.inner);
            occ.addColorStop(1, theme.outer);
            g.fillStyle = occ;
            g.fillRect(0, 0, size, size);
            g.restore();
            return c;
        }

        const baseGrad = g.createRadialGradient(
            cx - r * 0.34, cy - r * 0.36, r * 0.05,
            cx + r * 0.08, cy + r * 0.10, r * 1.25
        );
        baseGrad.addColorStop(0, theme.highlight);
        baseGrad.addColorStop(0.32, theme.midLight);
        baseGrad.addColorStop(0.68, theme.midDark);
        baseGrad.addColorStop(1, theme.shadow);
        g.fillStyle = baseGrad;
        g.fillRect(0, 0, size, size);

        g.globalCompositeOperation = 'screen';
        const rimGrad = g.createRadialGradient(
            cx + r * 0.52, cy + r * 0.48, r * 0.04,
            cx + r * 0.30, cy + r * 0.28, r * 0.95
        );
        rimGrad.addColorStop(0, theme.rim);
        rimGrad.addColorStop(0.55, theme.rimFade);
        rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rimGrad;
        g.fillRect(0, 0, size, size);

        const specGrad = g.createRadialGradient(
            cx - r * 0.35, cy - r * 0.36, 0,
            cx - r * 0.35, cy - r * 0.36, r * 0.48
        );
        specGrad.addColorStop(0, theme.specular);
        specGrad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = specGrad;
        g.fillRect(0, 0, size, size);

        g.restore();
        return c;
    }

    function buildSprites() {
        const dark = isDarkMode();
        const themes = [
            // 0: Electric Klein Blue (#1F3BFF) spheres with light rim highlight
            {
                highlight: dark ? '#DCE2FF' : '#EEF1FF',
                midLight:  dark ? '#5B70FF' : '#4D64FF',
                midDark:   '#1F3BFF',
                shadow:    dark ? '#0A1259' : '#0D196E',
                rim:       'rgba(255, 255, 255, 0.52)',
                rimFade:   'rgba(255, 255, 255, 0.16)',
                specular:  'rgba(255, 255, 255, 0.68)'
            },
            // 1: Deep Cobalt Klein spheres
            {
                highlight: dark ? '#BCC7FF' : '#DCE2FF',
                midLight:  '#3D55FF',
                midDark:   '#172ED9',
                shadow:    dark ? '#09114D' : '#0A1259',
                rim:       'rgba(143, 162, 255, 0.55)',
                rimFade:   'rgba(91, 112, 255, 0.18)',
                specular:  'rgba(255, 255, 255, 0.65)'
            },
            // 2: Graphite (#1B1B1A) satin spheres catching Klein Blue rim light
            {
                highlight: dark ? '#A8A49B' : '#9A9589',
                midLight:  dark ? '#5C5B57' : '#4A4945',
                midDark:   dark ? '#2B2B29' : '#262624',
                shadow:    '#121211',
                rim:       'rgba(31, 59, 255, 0.62)',
                rimFade:   'rgba(91, 112, 255, 0.20)',
                specular:  'rgba(255, 255, 255, 0.45)'
            },
            // 3: Clean pearl-white spheres with subtle Klein Blue reflection
            {
                highlight: '#FFFFFF',
                midLight:  dark ? '#F4F4F5' : '#FFFFFF',
                midDark:   dark ? '#A1A1AA' : '#D4D4D8',
                shadow:    dark ? '#3D3D3A' : '#71717A',
                rim:       'rgba(31, 59, 255, 0.48)',
                rimFade:   'rgba(91, 112, 255, 0.15)',
                specular:  'rgba(255, 255, 255, 0.78)'
            },
            // 4: Deep Graphite (#1B1B1A) crevice ambient-occlusion core spheres
            {
                occlusion: true,
                inner: '#1B1B1A',
                outer: '#10100F'
            }
        ];
        sprites = themes.map(createSphereSprite);
    }

    function buildMolecularHelix() {
        const rand = mulberry32(4219);
        const atoms = [];
        const turns = 2.65;
        const backboneSteps = 128;
        const grooveOffset = 2.46;

        function pickSprite(bias) {
            const p = rand();
            if (p < 0.36) return 0;
            if (p < 0.68) return 1;
            if (p < 0.85) return bias === 0 ? 2 : 3;
            return bias === 0 ? 3 : 2;
        }

        function addBackboneCluster(axisY, angle, strandIdx) {
            const cx = Math.cos(angle);
            const cz = Math.sin(angle);
            const rx = Math.cos(angle);
            const rz = Math.sin(angle);
            const tx = -rz;
            const tz = rx;

            atoms.push({
                lx: cx * 0.96,
                ly: axisY,
                lz: cz * 0.96,
                r: 0.056,
                spriteIdx: 4
            });

            for (let k = 0; k < 6; k++) {
                const radOff = (rand() - 0.5) * 0.17;
                const tanOff = (rand() - 0.5) * 0.17;
                const axOff = (rand() - 0.5) * 0.065;
                atoms.push({
                    lx: cx + rx * radOff + tx * tanOff,
                    ly: axisY + axOff,
                    lz: cz + rz * radOff + tz * tanOff,
                    r: 0.044 + rand() * 0.048,
                    spriteIdx: pickSprite(strandIdx)
                });
            }
        }

        for (let i = 0; i <= backboneSteps; i++) {
            const t = i / backboneSteps;
            const axisY = (t - 0.5) * 2.0;
            const angleA = t * turns * Math.PI * 2;
            const angleB = angleA + grooveOffset;

            addBackboneCluster(axisY, angleA, 0);
            addBackboneCluster(axisY, angleB, 1);
        }

        const totalRungs = 28;
        for (let b = 0; b < totalRungs; b++) {
            const t = (b + 0.5) / totalRungs;
            const axisY = (t - 0.5) * 2.0;
            const angleA = t * turns * Math.PI * 2;
            const angleB = angleA + grooveOffset;

            const ax = Math.cos(angleA) * 0.92;
            const az = Math.sin(angleA) * 0.92;
            const bx = Math.cos(angleB) * 0.92;
            const bz = Math.sin(angleB) * 0.92;

            const dx = bx - ax;
            const dz = bz - az;
            const chordLen = Math.hypot(dx, dz) || 1;
            const px = -dz / chordLen;
            const pz = dx / chordLen;

            const spheresInRung = 10;
            for (let s = 0; s <= spheresInRung; s++) {
                const f = s / spheresInRung;
                const mx = ax + dx * f;
                const mz = az + dz * f;
                const ringSpread = Math.sin(f * Math.PI) * 0.085;
                const lateral = (rand() - 0.5) * ringSpread;
                const axial = (rand() - 0.5) * 0.045;

                if (s > 1 && s < spheresInRung - 1 && s % 3 === 0) {
                    atoms.push({
                        lx: mx + px * lateral * 0.4,
                        ly: axisY + axial * 0.4,
                        lz: mz + pz * lateral * 0.4,
                        r: 0.042,
                        spriteIdx: 4
                    });
                }

                atoms.push({
                    lx: mx + px * lateral,
                    ly: axisY + axial,
                    lz: mz + pz * lateral,
                    r: 0.042 + rand() * 0.036,
                    spriteIdx: pickSprite(f < 0.5 ? 0 : 1)
                });

                if (s >= 2 && s <= spheresInRung - 2 && s % 2 === 0) {
                    const sideSign = (s % 4 === 0) ? 1 : -1;
                    atoms.push({
                        lx: mx + px * (sideSign * (0.055 + rand() * 0.04)),
                        ly: axisY + (rand() - 0.5) * 0.05,
                        lz: mz + pz * (sideSign * (0.055 + rand() * 0.04)),
                        r: 0.038 + rand() * 0.028,
                        spriteIdx: pickSprite(s % 4 === 0 ? 1 : 0)
                    });
                }
            }
        }

        return atoms;
    }

    const helixAtoms = buildMolecularHelix();

    function resize() {
        const wrapper = canvas.parentElement;
        if (!wrapper) return;

        if (config.anchorId) {
            const section = wrapper.parentElement;
            const anchor = document.getElementById(config.anchorId);
            if (anchor && section) {
                const sectionRect = section.getBoundingClientRect();
                const anchorRect = anchor.getBoundingClientRect();
                const foldHeight = Math.max(440, Math.round(anchorRect.top - sectionRect.top + 16));
                wrapper.style.height = foldHeight + 'px';
            }
        }

        const rect = wrapper.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const projected = new Array(helixAtoms.length);

    function drawFrame() {
        if (!width || !height || !sprites.length) return;
        ctx.clearRect(0, 0, width, height);

        const startX = -width * 0.04;
        const startY = height * config.startYRatio;
        const endX = width * 1.04;
        const endY = height * config.endYRatio;

        const centerX = (startX + endX) * 0.5;
        const centerY = (startY + endY) * 0.5;
        const diagLen = Math.hypot(endX - startX, endY - startY);
        const halfAxis = diagLen * 0.54;

        const diagAngle = Math.atan2(endY - startY, endX - startX);
        const cosDiag = Math.cos(diagAngle);
        const sinDiag = Math.sin(diagAngle);

        const helixRadius = Math.min(config.maxRadius, Math.max(66, Math.min(width * 0.095, height * 0.24)));
        const pitch = -0.08;
        const cosPitch = Math.cos(pitch);
        const sinPitch = Math.sin(pitch);

        const cosPhase = Math.cos(phase);
        const sinPhase = Math.sin(phase);
        const fov = 1250;

        let count = 0;
        for (let i = 0; i < helixAtoms.length; i++) {
            const a = helixAtoms[i];
            const rx = (a.lx * cosPhase - a.lz * sinPhase) * helixRadius;
            const rz = (a.lx * sinPhase + a.lz * cosPhase) * helixRadius;
            const ry = a.ly * halfAxis;

            const py3 = ry * cosPitch - rz * sinPitch;
            const pz3 = ry * sinPitch + rz * cosPitch;
            const sx3 = py3 * cosDiag - rx * sinDiag;
            const sy3 = py3 * sinDiag + rx * cosDiag;

            const scale = fov / Math.max(200, fov - pz3);
            const screenX = centerX + sx3 * scale;
            const screenY = centerY + sy3 * scale;
            const screenR = a.r * helixRadius * scale * 1.12;

            if (
                screenX + screenR < -40 || screenX - screenR > width + 40 ||
                screenY + screenR < -40 || screenY - screenR > height + 40
            ) {
                continue;
            }

            projected[count++] = {
                x: screenX,
                y: screenY,
                z: pz3,
                r: screenR,
                spriteIdx: a.spriteIdx
            };
        }

        const visible = projected.slice(0, count);
        visible.sort((a, b) => a.z - b.z);

        for (let i = 0; i < visible.length; i++) {
            const p = visible[i];
            const sprite = sprites[p.spriteIdx];
            const d = p.r * 2.18;
            ctx.drawImage(sprite, p.x - d * 0.5, p.y - d * 0.5, d, d);
        }
    }

    function animate() {
        phase += config.speed;
        drawFrame();
        if (!prefersReducedMotion) {
            requestAnimationFrame(animate);
        }
    }

    buildSprites();
    resize();
    if (prefersReducedMotion) {
        drawFrame();
    } else {
        animate();
    }

    window.addEventListener('resize', () => {
        resize();
        if (prefersReducedMotion) drawFrame();
    });

    const observer = new MutationObserver(() => {
        buildSprites();
        if (prefersReducedMotion) drawFrame();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
};
