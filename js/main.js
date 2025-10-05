// 主JavaScript文件
// 实现网站的交互功能

// 导航栏滚动效果
/**
 * 处理导航栏滚动效果
 * 当页面滚动时，改变导航栏样式
 */
function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// 移动端菜单切换
/**
 * 切换移动端菜单的显示/隐藏状态
 */
function toggleMobileMenu() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // 切换菜单图标
      const icon = mobileMenuButton.querySelector('i');
      if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }
}

// 回到顶部按钮
/**
 * 实现回到顶部功能
 * 当页面滚动到一定距离时显示按钮，点击后平滑滚动到顶部
 */
function initBackToTopButton() {
  const backToTopButton = document.createElement('button');
  backToTopButton.id = 'back-to-top';
  backToTopButton.className = 'back-to-top';
  backToTopButton.innerHTML = '<i class="fa fa-arrow-up"></i>';
  backToTopButton.setAttribute('aria-label', '回到顶部');
  
  document.body.appendChild(backToTopButton);
  
  // 监听滚动事件，控制按钮显示/隐藏
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });
  
  // 点击按钮回到顶部
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// 淡入动画效果
/**
 * 为页面元素添加淡入动画效果
 * 当元素进入视口时触发动画
 */
function initFadeInAnimation() {
  const fadeElements = document.querySelectorAll('.module-card, .content-card');
  
  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  fadeElements.forEach(element => {
    fadeInObserver.observe(element);
  });
}

// 滚动加载更多功能
/**
 * 实现滚动加载更多内容的功能
 * 当滚动到页面底部时，加载更多内容
 */
function initInfiniteScroll() {
  // 检查是否有内容列表
  const contentContainer = document.querySelector('.articles-container');
  if (!contentContainer) return;
  
  let isLoading = false;
  let page = 1;
  
  // 创建加载指示器
  const loadingIndicator = document.createElement('div');
  loadingIndicator.className = 'infinite-scroll-indicator';
  loadingIndicator.innerHTML = '<div class="loading"></div><p>加载中...</p>';
  document.body.appendChild(loadingIndicator);
  loadingIndicator.style.display = 'none';
  
  // 模拟加载更多数据
  async function loadMoreData() {
    if (isLoading) return;
    
    isLoading = true;
    loadingIndicator.style.display = 'block';
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 模拟生成新内容
      page++;
      
      // 如果是示例页面，限制加载次数
      if (page > 3) {
        loadingIndicator.innerHTML = '<p>没有更多内容了</p>';
        return;
      }
      
      // 生成新的文章卡片
      const newArticles = generateNewArticles(page);
      contentContainer.insertAdjacentHTML('beforeend', newArticles);
      
    } catch (error) {
      console.error('加载更多内容失败:', error);
      loadingIndicator.innerHTML = '<p class="text-red-500">加载失败，请重试</p>';
    } finally {
      isLoading = false;
      loadingIndicator.style.display = 'none';
    }
  }
  
  // 生成新文章HTML
  function generateNewArticles(pageNum) {
    // 根据页面类型生成不同的内容
    const pageType = window.location.pathname;
    let category = '';
    let categoryColor = '';
    let imagePrefix = '';
    
    if (pageType.includes('books')) {
      category = '读书';
      categoryColor = 'bg-secondary';
      imagePrefix = 'book';
    } else if (pageType.includes('ai')) {
      category = 'AI成长';
      categoryColor = 'bg-accent';
      imagePrefix = 'ai';
    } else if (pageType.includes('reflection')) {
      category = '体悟成长';
      categoryColor = 'bg-dark';
      imagePrefix = 'reflection';
    }
    
    let html = '';
    for (let i = 1; i <= 3; i++) {
      const randomNum = Math.floor(Math.random() * 1000);
      html += `
        <article class="content-card rounded-xl overflow-hidden shadow card-hover">
          <div class="relative h-48 overflow-hidden">
            <img src="https://picsum.photos/seed/${imagePrefix}${pageNum}${i}${randomNum}/600/400" alt="文章图片" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
            <span class="absolute top-3 left-3 ${categoryColor} text-white text-xs font-bold px-3 py-1 rounded-full">${category}</span>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2 line-clamp-2">示例文章标题 ${pageNum}-${i}</h3>
            <p class="text-dark/70 mb-4 line-clamp-3">这是一篇示例文章的简介内容，展示了滚动加载功能的效果。通过无限滚动，用户可以持续浏览更多内容而不需要点击分页按钮。</p>
            <div class="flex justify-between items-center text-sm text-dark/60">
              <span><i class="fa fa-calendar mr-1"></i> 2024-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}</span>
              <a href="#" class="text-primary font-medium">阅读全文</a>
            </div>
          </div>
        </article>
      `;
    }
    return html;
  }
  
  // 监听滚动事件，实现无限滚动
  window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const clientHeight = document.documentElement.clientHeight;
    
    // 当滚动到距离底部100px时，加载更多内容
    if (scrollTop + clientHeight >= scrollHeight - 100 && !isLoading) {
      loadMoreData();
    }
  });
}

// 图片懒加载
/**
 * 实现图片懒加载功能
 * 当图片进入视口时才加载，提高页面加载性能
 */
function initImageLazyLoad() {
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const image = entry.target;
          image.src = image.dataset.src;
          image.removeAttribute('data-src');
          imageObserver.unobserve(image);
        }
      });
    });
    
    lazyImages.forEach(image => {
      imageObserver.observe(image);
    });
  } else {
    // 降级方案
    lazyImages.forEach(image => {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    });
  }
}

// 初始化所有功能
/**
 * 初始化网站所有交互功能
 * 在DOM加载完成后执行
 */
function init() {
  // 监听滚动事件
  window.addEventListener('scroll', handleNavbarScroll);
  
  // 初始化移动端菜单
  toggleMobileMenu();
  
  // 初始化回到顶部按钮
  initBackToTopButton();
  
  // 初始化淡入动画
  initFadeInAnimation();
  
  // 初始化滚动加载更多
  initInfiniteScroll();
  
  // 初始化图片懒加载
  initImageLazyLoad();
}

// DOM加载完成后执行初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}