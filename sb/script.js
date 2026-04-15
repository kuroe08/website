// 汉堡菜单切换
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.classList.toggle('active');
});

// 作品分类筛选
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 移除所有按钮的active类
        filterBtns.forEach(b => b.classList.remove('active'));
        // 添加当前按钮的active类
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});



// 关闭移动端菜单
if (navLinks && burger) {
    navLinks.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.classList.remove('active');
    });
}

// 表单提交
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // 简单验证
        if (name && email && message) {
            alert('表单提交成功！我们会尽快与您联系。');
            contactForm.reset();
        } else {
            alert('请填写所有必填字段');
        }
    });
}



// 导航栏活动状态高亮
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';
    
    // 检查当前滚动位置对应的section
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // 更新导航链接的活动状态
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// 监听滚动事件更新活动导航链接
window.addEventListener('scroll', updateActiveNavLink);

// 页面加载时初始化活动导航链接
window.addEventListener('load', () => {
    // 对于独立页面，基于URL更新导航状态
    const currentUrl = window.location.href;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkUrl = new URL(link.href).pathname;
        const currentPath = new URL(currentUrl).pathname;
        
        // 对于独立页面
        if (linkUrl !== '/' && currentPath.includes(linkUrl)) {
            link.classList.add('active');
        }
        // 对于首页的锚点链接
        else if (linkUrl === '/' && currentPath === '/' && link.getAttribute('href') === '#home') {
            link.classList.add('active');
        }
    });
    
    // 对于首页，基于滚动位置更新
    if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
        updateActiveNavLink();
    }
});

// 滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有section
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
