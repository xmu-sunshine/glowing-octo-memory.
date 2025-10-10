// 深色模式切换功能
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

// 检查用户偏好设置
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
} else {
    body.classList.remove('dark-mode');
    themeIcon.textContent = '🌙';
}

// 切换主题事件
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // 考虑固定导航栏高度
                behavior: 'smooth'
            });
        }
    });
});

// 预约按钮功能
const bookBtn = document.querySelector('.book-btn');
bookBtn.addEventListener('click', () => {
    // 简单的预约确认
    alert('感谢您的预约！我们将尽快与您联系确认拍摄详情。');
});

// 图片懒加载功能
const galleryImages = document.querySelectorAll('.gallery-item img');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            // 在实际项目中，您可以将data-src属性替换为真实的图片路径
            // 这里我们只是模拟懒加载效果
            img.src = img.src; // 触发加载
            observer.unobserve(img); // 停止观察已加载的图片
        }
    });
}, {
    rootMargin: '50px' // 在图片进入视窗前50px就开始加载
});

galleryImages.forEach(img => {
    imageObserver.observe(img);
});

// 滚动动画效果
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 观察需要动画的元素
document.querySelectorAll('.gallery-item, .about-section > *, .contact-section > *').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});