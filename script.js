const canvas = document.getElementById('syntaxCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const chars = "{ } ( ) < > / ; ! = + - * [ ] ? & % $ # @ _"; 
const colors = ["#94a3b8", "#6366f1", "#ac11eeff"];

function resize() {
    width = canvas.width = document.getElementById('home').offsetWidth;
    height = canvas.height = document.getElementById('home').offsetHeight;
}

class Particle {
    constructor() {
        this.reset(true); 
    }

    reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 50;
        
        const scale = 0.5 + (Math.random() * 2);
        this.size = 50 * scale; 
        
        this.char = chars.charAt(Math.floor(Math.random() * chars.length));
        
        this.velocity = (1 + Math.random()) * scale; 
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 2; 
        
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = 0.15 * scale; 
    }

    update() {
        this.y -= this.velocity;
        this.rotation += this.rotationSpeed;

        if (this.y < -50) {
            this.reset(false);
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.globalAlpha = this.opacity;
        ctx.font = `bold ${this.size}px monospace`; 
        ctx.fillStyle = this.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.char, 0, 0);
        ctx.restore();
    }
}

function init() {
    resize();
    for (let i = 0; i < 175; i++) {
        particles.push(new Particle());
    }

    animate();
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
window.addEventListener('load', init);