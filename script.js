document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const backgroundMusic = document.getElementById('backgroundMusic');
    let currentSlide = 0;
    let isPlaying = false;

    // 初始化幻灯片
    function initSlider() {
        updateSlideVisibility();
        updateIndicators();
        updateNavigationButtons();
        // 尝试播放背景音乐
        playBackgroundMusic();
    }

    // 更新幻灯片可见性
    function updateSlideVisibility() {
        slides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }

    // 更新指示器状态
    function updateIndicators() {
        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    // 更新导航按钮状态
    function updateNavigationButtons() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === slides.length - 1;
    }

    // 播放背景音乐
    function playBackgroundMusic() {
        if (!isPlaying) {
            backgroundMusic.play().catch(error => {
                console.log('无法自动播放音乐:', error);
                // 创建一个播放按钮提示
                createMusicPlayButton();
            });
            isPlaying = true;
        }
    }

    // 创建音乐播放按钮
    function createMusicPlayButton() {
        const playButton = document.createElement('button');
        playButton.textContent = '播放背景音乐';
        playButton.style.position = 'fixed';
        playButton.style.bottom = '20px';
        playButton.style.right = '20px';
        playButton.style.padding = '10px 20px';
        playButton.style.background = '#4CAF50';
        playButton.style.color = 'white';
        playButton.style.border = 'none';
        playButton.style.borderRadius = '25px';
        playButton.style.fontSize = '14px';
        playButton.style.cursor = 'pointer';
        playButton.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
        playButton.id = 'musicPlayButton';

        playButton.addEventListener('click', function() {
            backgroundMusic.play();
            isPlaying = true;
            this.remove();
        });

        document.body.appendChild(playButton);
    }

    // 下一页
    function nextSlide() {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            updateSlideVisibility();
            updateIndicators();
            updateNavigationButtons();
        }
    }

    // 上一页
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlideVisibility();
            updateIndicators();
            updateNavigationButtons();
        }
    }

    // 跳转到指定幻灯片
    function goToSlide(index) {
        currentSlide = index;
        updateSlideVisibility();
        updateIndicators();
        updateNavigationButtons();
    }

    // 事件监听器
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // 指示器点击事件
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    // 键盘导航
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });

    // 触摸滑动支持
    let touchStartY = 0;
    let touchEndY = 0;

    function handleTouchStart(e) {
        touchStartY = e.changedTouches[0].screenY;
    }

    function handleTouchEnd(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndY < touchStartY - swipeThreshold) {
            // 向上滑动
            nextSlide();
        } else if (touchEndY > touchStartY + swipeThreshold) {
            // 向下滑动
            prevSlide();
        }
    }

    document.addEventListener('touchstart', handleTouchStart, false);
    document.addEventListener('touchend', handleTouchEnd, false);

    // 自动播放功能
    let autoPlayInterval;
    const autoPlayDelay = 5000; // 5秒

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            if (currentSlide < slides.length - 1) {
                nextSlide();
            } else {
                currentSlide = 0;
                updateSlideVisibility();
                updateIndicators();
                updateNavigationButtons();
            }
        }, autoPlayDelay);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // 鼠标悬停时停止自动播放
    const slideContainer = document.querySelector('.slide-container');
    slideContainer.addEventListener('mouseenter', stopAutoPlay);
    slideContainer.addEventListener('mouseleave', startAutoPlay);

    // 初始化
    initSlider();
    startAutoPlay();
});