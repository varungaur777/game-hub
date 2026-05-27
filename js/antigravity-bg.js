const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}
window.addEventListener('resize', resize);
resize();

// Using the exact config parameters provided by the user for the Antigravity effect
const config = {
    count: 300,
    magnetRadius: 150, // scaled up for screen visibility
    ringRadius: 10,
    waveSpeed: 0.4,
    waveAmplitude: 1,
    particleSize: 2,
    lerpSpeed: 0.1,
    color: '#FF9FFC', // Pinkish color provided
    pulseSpeed: 3,
    fieldStrength: 10
};

const particles = [];
for(let i=0; i<config.count; i++) {
    particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        phase: Math.random() * Math.PI * 2,
        size: Math.random() * config.particleSize + 1
    });
}

let mouse = { x: -1000, y: -1000 };
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener('mouseout', () => {
    mouse.x = -1000;
    mouse.y = -1000;
});

let time = 0;

function animate() {
    // Slight trail effect by drawing a semi-transparent black rectangle
    ctx.fillStyle = 'rgba(5, 5, 5, 0.4)';
    ctx.fillRect(0, 0, width, height);
    
    time += 0.016; 

    particles.forEach(p => {
        // Wave motion
        p.x += Math.cos(time * config.waveSpeed + p.phase) * config.waveAmplitude;
        p.y += Math.sin(time * config.waveSpeed + p.phase) * config.waveAmplitude;

        // Base drift
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around screen edges
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;
        if (p.y > height + 20) p.y = -20;
        if (p.y < -20) p.y = height + 20;

        // Mouse interaction (Antigravity field)
        let dx = mouse.x - p.x;
        let dy = mouse.y - p.y;
        let dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < config.magnetRadius) {
            let force = (config.magnetRadius - dist) / config.magnetRadius;
            // Push away (Antigravity)
            let fx = (dx / dist) * force * config.fieldStrength;
            let fy = (dy / dist) * force * config.fieldStrength;
            
            p.x -= fx * config.lerpSpeed * 10;
            p.y -= fy * config.lerpSpeed * 10;
        }

        // Pulse size
        let currentSize = p.size + Math.sin(time * config.pulseSpeed + p.phase) * 1;
        if (currentSize < 0.5) currentSize = 0.5;

        // Draw capsule shape
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        // Extend line based on velocity to form a capsule
        ctx.lineTo(p.x + p.vx * 4, p.y + p.vy * 4);
        ctx.strokeStyle = config.color;
        ctx.lineWidth = currentSize;
        ctx.lineCap = 'round';
        ctx.stroke();
    });

    requestAnimationFrame(animate);
}

animate();
