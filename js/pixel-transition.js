document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll('.pixel-transition');
    const cols = 20; // More columns for a rectangular button
    const rows = 5;
    const animationStepDuration = 0.3;
    const pixelColor = '#ffffff';

    buttons.forEach(btn => {
        const pixelGrid = btn.querySelector('.pt-pixels');
        const activeEl = btn.querySelector('.pt-active');
        let isActive = false;
        let delayedCall = null;

        // Create pixels
        pixelGrid.innerHTML = '';
        const sizeX = 100 / cols;
        const sizeY = 100 / rows;
        
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const pixel = document.createElement('div');
                pixel.classList.add('pt-pixel');
                pixel.style.backgroundColor = pixelColor;
                pixel.style.width = `${sizeX + 0.1}%`; // +0.1 to avoid subpixel rendering gaps
                pixel.style.height = `${sizeY + 0.1}%`;
                pixel.style.left = `${col * sizeX}%`;
                pixel.style.top = `${row * sizeY}%`;
                pixelGrid.appendChild(pixel);
            }
        }

        const animatePixels = (activate) => {
            isActive = activate;
            const pixels = btn.querySelectorAll('.pt-pixel');
            
            gsap.killTweensOf(pixels);
            if (delayedCall) {
                delayedCall.kill();
            }

            gsap.set(pixels, { display: 'none' });
            
            const staggerDuration = animationStepDuration / pixels.length;

            gsap.to(pixels, {
                display: 'block',
                duration: 0,
                stagger: {
                    each: staggerDuration,
                    from: 'random'
                }
            });

            delayedCall = gsap.delayedCall(animationStepDuration, () => {
                activeEl.style.display = activate ? 'flex' : 'none';
            });

            gsap.to(pixels, {
                display: 'none',
                duration: 0,
                delay: animationStepDuration,
                stagger: {
                    each: staggerDuration,
                    from: 'random'
                }
            });
        };

        btn.addEventListener('mouseenter', () => {
            if (!isActive) animatePixels(true);
        });

        btn.addEventListener('mouseleave', () => {
            if (isActive) animatePixels(false);
        });
    });
});
