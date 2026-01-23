// 1. 获取元素
        const form = document.getElementById('activation-form');
        const stateA = document.getElementById('state-a');
        const stateB = document.getElementById('state-b');
        const btnSubmit = document.getElementById('btn-submit');
        const btnText = btnSubmit.querySelector('.btn-text');
        const spinner = btnSubmit.querySelector('.spinner');
        const reviewWrapper = document.getElementById('review-wrapper');

        // Inputs
        const orderInput = document.getElementById('order-id');
        const emailInput = document.getElementById('user-email');
        const termsCheck = document.getElementById('terms-check');
        
        // Errors
        const errorOrder = document.getElementById('error-order');
        const errorEmail = document.getElementById('error-email');

        const urlParams = new URLSearchParams(window.location.search);
        const source = urlParams.get('source');
        const isDevMode = urlParams.get('dev') === 'true';

        // =================================================================================
        // ⭐ CARD POSITIONS CONFIGURATION ⭐
        // =================================================================================
        let cardPositions = [
            { id: 1, top: '18%', left: '2%', animationDelay: '0s' },
            { id: 2, top: '38%', left: '5%', animationDelay: '1.2s' },
            { id: 3, top: '22%', left: '22%', animationDelay: '2.5s', mobileVisible: true },
            { id: 4, top: '18%', left: 'auto', right: '2%', animationDelay: '0.5s' },
            { id: 5, top: '38%', left: 'auto', right: '5%', animationDelay: '3s' },
            { id: 6, top: '22%', left: 'auto', right: '22%', animationDelay: '1.8s', mobileVisible: true },
            { id: 7, top: 'auto', bottom: '18%', left: '5%', animationDelay: '0.8s' },
            { id: 8, top: 'auto', bottom: '2%', left: '15%', animationDelay: '2.2s' },
            { id: 9, top: 'auto', bottom: '32%', left: '2%', animationDelay: '3.5s' },
            { id: 10, top: 'auto', bottom: '18%', left: 'auto', right: '5%', animationDelay: '1.5s' },
            { id: 11, top: 'auto', bottom: '2%', left: 'auto', right: '15%', animationDelay: '4s' },
            { id: 12, top: 'auto', bottom: '32%', left: 'auto', right: '2%', animationDelay: '2.8s' }
        ];

        // 🐶 宠物评论数据 (Pet Reviews)
        // 使用 place.dog 和 placekitten 获取随机可爱的猫狗图片
        const reviews = [
            { name: "Luna's Mom", text: "My cat usually hates water fountains, but she loves this one! It's whisper quiet.", type: "cat" },
            { name: "Max the Golden", text: "Finally, a fountain that doesn't get slimy. The filters work amazing!", type: "dog" },
            { name: "Bella's Dad", text: "Activated my warranty in seconds. The support team helped me set it up.", type: "dog" },
            { name: "Charlie", text: "Woof! (Translation: Best water ever!)", type: "dog" },
            { name: "Oliver's Human", text: "The stainless steel top is so easy to clean. Highly recommend for multiple cats.", type: "cat" },
            { name: "Cooper", text: "I love the running water stream. Keeps me drinking all day!", type: "dog" },
            { name: "Lucy", text: "My kidneys are happy! My vet said I'm much more hydrated now.", type: "cat" },
            { name: "Daisy's Mom", text: "Got a free toy for testing the new model. Pektaco rocks!", type: "dog" },
            { name: "Rocky", text: "Sturdy enough that I can't knock it over. My owner is pleased.", type: "dog" },
            { name: "Milo", text: "Fresh water 24/7. What more can a kitty ask for?", type: "cat" },
            { name: "Teddy", text: "The night light is cool, I can find my water in the dark.", type: "dog" },
            { name: "Chloe", text: "Super fast shipping and great packaging. 5 stars!", type: "cat" }
        ];

        // 获取随机宠物头像链接
        function getPetAvatar(type, index) {
            // 使用 reliable placeholder services
            if (type === 'dog') {
                return `https://placedog.net/100/100?id=${index + 1}`; 
            } else {
                return `https://placekitten.com/100/100?image=${index + 1}`;
            }
        }

        function createReviews() {
            reviewWrapper.innerHTML = '';
            
            for(let i=0; i<reviews.length; i++) {
                const review = reviews[i];
                const pos = cardPositions[i];
                if (!pos) continue;

                const card = document.createElement('div');
                card.className = `review-card`;
                card.id = `card-${i}`;
                
                // Apply Styles from Config
                if (pos.top && pos.top !== 'auto') card.style.top = pos.top;
                if (pos.bottom && pos.bottom !== 'auto') card.style.bottom = pos.bottom;
                if (pos.left && pos.left !== 'auto') card.style.left = pos.left;
                if (pos.right && pos.right !== 'auto') card.style.right = pos.right;
                
                // Animation settings
                if (!isDevMode) {
                    card.style.animationName = 'float-random';
                    card.style.animationDuration = '7s';
                    card.style.animationIterationCount = 'infinite';
                    card.style.animationDirection = 'alternate';
                    card.style.animationTimingFunction = 'ease-in-out';
                    card.style.animationDelay = pos.animationDelay;
                }

                if (pos.mobileVisible) {
                    card.setAttribute('data-mobile-visible', 'true');
                }
                
                // 简单的图片哈希，为了让每次显示的图片稍微不一样但固定
                // 注意：placekitten 和 placedog 有时不稳定，如果挂了可以换成 picsum 加上 keywords
                // 备选方案：`https://source.unsplash.com/100x100/?${review.type}` (unsplash source 已停用)
                // 使用 picsum 作为备选
                const imgSrc = `https://loremflickr.com/100/100/${review.type}?lock=${i}`;

                card.innerHTML = `
                    <img src="${imgSrc}" class="review-avatar" alt="${review.name}">
                    <div class="review-content">
                        <h4>${review.name}</h4>
                        <p>"${review.text}"</p>
                    </div>
                `;
                reviewWrapper.appendChild(card);

                if (isDevMode) {
                    makeDraggable(card, i);
                }
            }
        }

        function makeDraggable(el, index) {
            el.classList.add('draggable');
            let isDragging = false;
            let startX, startY, initialLeft, initialTop;

            el.addEventListener('mousedown', (e) => {
                isDragging = true;
                el.style.zIndex = 1000;
                const rect = el.getBoundingClientRect();
                startX = e.clientX;
                startY = e.clientY;
                const style = window.getComputedStyle(el);
                initialLeft = parseInt(style.left, 10);
                initialTop = parseInt(style.top, 10);
                e.preventDefault();
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                el.style.left = `${initialLeft + dx}px`;
                el.style.top = `${initialTop + dy}px`;
                el.style.right = 'auto';
                el.style.bottom = 'auto';
            });

            window.addEventListener('mouseup', () => {
                if (!isDragging) return;
                isDragging = false;
                el.style.zIndex = 5;
                const rect = el.getBoundingClientRect();
                const parentRect = reviewWrapper.getBoundingClientRect();
                const topPct = ((rect.top - parentRect.top) / parentRect.height * 100).toFixed(1) + '%';
                const leftPct = ((rect.left - parentRect.left) / parentRect.width * 100).toFixed(1) + '%';
                cardPositions[index].top = topPct;
                cardPositions[index].left = leftPct;
                cardPositions[index].right = 'auto';
                cardPositions[index].bottom = 'auto';
                console.clear();
                console.log("✅ New Configuration (Copy this):");
                console.log(JSON.stringify(cardPositions, null, 4));
            });
        }

        // 2. 表单提交逻辑
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            errorOrder.style.display = 'none';
            orderInput.classList.remove('error');
            errorEmail.style.display = 'none';
            emailInput.classList.remove('error');

            let isValid = true;
            if (orderInput.value.length < 5) {
                errorOrder.style.display = 'block';
                orderInput.classList.add('error');
                isValid = false;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                errorEmail.style.display = 'block';
                emailInput.classList.add('error');
                isValid = false;
            }
            if (!termsCheck.checked) {
                alert("Please agree to the terms.");
                isValid = false;
            }
            if (!isValid) return;

            btnSubmit.disabled = true;
            btnText.textContent = "VERIFYING...";
            spinner.style.display = "block";

            // 数据提交逻辑
            const platform = new URLSearchParams(window.location.search).get('platform') || navigator.platform || '';
            const payload = {
                orderId: orderInput.value,
                email: emailInput.value,
                name: document.getElementById('user-name').value,
                source: source || 'direct',
                platform: platform,
                createdAt: new Date().toISOString()
            };

            const submitAction = fetch('/api/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }).then(response => {
                if (!response.ok) {
                    throw new Error('Request failed');
                }
                return response.json().catch(() => ({}));
            });

            submitAction
                .then(() => {
                    stateA.style.display = 'none';
                    stateB.style.display = 'block';
                    createReviews();
                    setTimeout(() => {
                        reviewWrapper.classList.add('visible');
                    }, 50);
                    fireConfetti();
                    if(isDevMode) {
                        console.log("🔧 Developer Mode Enabled");
                    }
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    alert("Submission failed. Please check your internet connection.");
                    btnSubmit.disabled = false;
                    btnText.textContent = "ACTIVATE WARRANTY";
                    spinner.style.display = "none";
                });
        });

        // 4. Confetti 实现
        function fireConfetti() {
            const canvas = document.getElementById('confetti-canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const pieces = [];
            const numberOfPieces = 150;
            // Pektaco 品牌色 Confetti: 棕色、橙色、绿色、浅黄
            const colors = ['#4A3B32', '#D98E5F', '#10B981', '#FCD34D', '#FFFFFF'];

            for (let i = 0; i < numberOfPieces; i++) {
                pieces.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height - canvas.height,
                    rotation: Math.random() * 360,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    size: Math.random() * 8 + 4,
                    speed: Math.random() * 4 + 2
                });
            }

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                pieces.forEach((p) => {
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rotation * Math.PI / 180);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                    ctx.restore();
                    p.y += p.speed;
                    p.rotation += 2;
                    if (p.y > canvas.height) {
                        p.y = -20;
                    }
                });
                requestAnimationFrame(draw);
            }
            draw();
            setTimeout(() => {
                canvas.style.opacity = '0';
                canvas.style.transition = 'opacity 1s';
            }, 4000);
        }

        window.addEventListener('resize', () => {
            const canvas = document.getElementById('confetti-canvas');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
