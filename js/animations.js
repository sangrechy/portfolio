/**
 * ============================================================================
 * SPRITE SEQUENCE CONTROLLER — MITHUN PORTFOLIO (2027 EDITION)
 * Preloads and drives frame-accurate character sequences without layout jank
 * ============================================================================
 */

class SpriteSequence {
    constructor(elementId, basePath, frameCount, intervalMs, loop = true) {
        this.element = document.getElementById(elementId);
        this.basePath = basePath;
        this.frameCount = frameCount;
        this.intervalMs = intervalMs;
        this.loop = loop;

        this.currentFrame = 1;
        this.timer = null;
        this.isPlaying = false;
        this.cache = {};

        this.preload(basePath, frameCount);
    }

    preload(basePath, count) {
        if (this.cache[basePath]) return;
        this.cache[basePath] = [];
        for (let i = 1; i <= count; i++) {
            const img = new Image();
            img.src = `${basePath}${i}.png`;
            if (typeof img.decode === 'function') {
                img.decode().catch(() => {});
            }
            this.cache[basePath].push(img);
        }
    }

    start() {
        if (this.isPlaying || !this.element) return;
        this.isPlaying = true;
        this.timer = setInterval(() => this.step(), this.intervalMs);
    }

    stop() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    step() {
        this.currentFrame++;
        if (this.currentFrame > this.frameCount) {
            if (this.loop) {
                this.currentFrame = 1;
            } else {
                this.currentFrame = this.frameCount;
                this.stop();
                return;
            }
        }
        this.render();
    }

    render() {
        if (!this.element) return;
        const frames = this.cache[this.basePath];
        if (frames && frames[this.currentFrame - 1]) {
            this.element.src = frames[this.currentFrame - 1].src;
        }
    }

    setSequence(basePath) {
        if (this.basePath === basePath) return;
        this.basePath = basePath;
        this.preload(basePath, this.frameCount);
        this.render();
    }
}

window.portfolioSprites = {};

window.initPortfolioSprites = function initPortfolioSprites() {
    window.portfolioSprites.bike = new SpriteSequence('jane-bike', 'res/chibi_jane/bike_front/', 8, 110, true);
    window.portfolioSprites.bike.preload('res/chibi_jane/bike_back/', 8);

    window.portfolioSprites.clinging = new SpriteSequence('jane-clinging', 'res/chibi_jane/clinging/', 4, 200, true);
    window.portfolioSprites.bye = new SpriteSequence('jane-bye', 'res/chibi_jane/bye/', 4, 140, true);
};
