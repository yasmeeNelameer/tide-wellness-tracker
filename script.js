(function animateRings()
        {
            const ringWater = document.getElementById('ringWater');
            const ringMove = document.getElementById('ringMove');
            const ringRest = document.getElementById('ringRest');
            
            const waterVal = document.getElementById('waterVal');
            const moveVal = document.getElementById('moveVal');
            const restVal = document.getElementById('restVal');
            const totalScore = document.getElementById('totalScore');

           
            const targets = { water: 80, move: 65, rest: 90 };
            
            
            const circWater = 2 * Math.PI * 110;
            const circMove = 2 * Math.PI * 90;
            const circRest = 2 * Math.PI * 70;

        
            ringWater.style.strokeDasharray = circWater;
            ringWater.style.strokeDashoffset = circWater;
            
            ringMove.style.strokeDasharray = circMove;
            ringMove.style.strokeDashoffset = circMove;
            
            ringRest.style.strokeDasharray = circRest;
            ringRest.style.strokeDashoffset = circRest;

            
            const observer = new IntersectionObserver((entries) => 
            {
                entries.forEach(e => 
                {
                    if (e.isIntersecting)
                    {
                       
                        ringWater.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.16, 1, 0.3, 1)';
                        ringWater.style.strokeDashoffset = circWater - (targets.water / 100) * circWater;

                        ringMove.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s';
                        ringMove.style.strokeDashoffset = circMove - (targets.move / 100) * circMove;

                        ringRest.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s';
                        ringRest.style.strokeDashoffset = circRest - (targets.rest / 100) * circRest;

                        
                        animateCount(waterVal, targets.water);
                        animateCount(moveVal, targets.move);
                        animateCount(restVal, targets.rest);
                        animateCount(totalScore, Math.round((targets.water + targets.move + targets.rest) / 3));

                        observer.disconnect();
                    }
                });
            }, { threshold: 0.3 });
            observer.observe(document.getElementById('rhythmPanel'));

            function animateCount(element, target) {
                let current = 0;
                const duration = 2000;
                const stepTime = Math.abs(Math.floor(duration / target));
                const timer = setInterval(() => {
                    current++;
                    element.textContent = current + '%';
                    if (current >= target) {
                        clearInterval(timer);
                    }
                }, stepTime);
            }
        })();

        (function skyScroll(){
            const skyBg = document.getElementById('skyBg');
            const stops = [
                { color: '#17122a' }, 
                { color: '#0c1b26' }, 
                { color: '#250f24' }, 
                { color: '#090812' }  
            ];

            function hexToRgb(hex) {
                const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                return result ? [
                    parseInt(result[1], 16),
                    parseInt(result[2], 16),
                    parseInt(result[3], 16)
                ] : [7, 7, 10];
            }

            function lerp(a, b, t) { return a + (b-a)*t; }
            function lerpColor(c1,c2,t){
                return [
                    Math.round(lerp(c1[0],c2[0],t)),
                    Math.round(lerp(c1[1],c2[1],t)),
                    Math.round(lerp(c1[2],c2[2],t))
                ];
            }
            function toRgb(c){ return `rgb(${c[0]},${c[1]},${c[2]})`; }

            function update(){
                const doc = document.documentElement;
                const max = doc.scrollHeight - doc.clientHeight;
                const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

                const segments = stops.length - 1;
                const segPos = progress * segments;
                const idx = Math.min(segments - 1, Math.floor(segPos));
                const t = segPos - idx;

                const c1 = hexToRgb(stops[idx].color);
                const c2 = hexToRgb(stops[idx+1].color);
                const finalColor = lerpColor(c1, c2, t);

                skyBg.style.background = `radial-gradient(circle at 50% -20%, ${toRgb(finalColor)}, #07070a 75%)`;
            }

            let ticking = false;
            window.addEventListener('scroll', () => {
                if (!ticking){
                    requestAnimationFrame(() => { update(); ticking = false; });
                    ticking = true;
                }
            });
            window.addEventListener('resize', update);
            update();
        })();


        (function cardReveal(){
            const cards = document.querySelectorAll('.card');
            const io = new IntersectionObserver((entries) => {
                entries.forEach((e, i) => {
                    if (e.isIntersecting){
                        setTimeout(() => {
                            e.target.classList.add('in');
                            const barFill = e.target.querySelector('.card-bar-fill');
                            if (barFill) {
                                barFill.style.width = barFill.dataset.width;
                            }
                        }, i * 150);
                        io.unobserve(e.target);
                    }
                });
            }, { threshold: 0.15 });
            cards.forEach(c => io.observe(c));
        })();

        const menuBtn = document.getElementById('menuBtn');
        const mobileMenu = document.getElementById('mobileMenu');

        menuBtn?.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });

        const earlyAccessForm = document.getElementById('earlyAccessForm');
        earlyAccessForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = earlyAccessForm.querySelector('input[type="email"]');
            alert(`Early access secure slot requested for: ${emailInput.value}`);
            emailInput.value = '';
        });
