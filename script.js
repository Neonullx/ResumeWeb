// 获取页面中需要用 JavaScript 控制的元素。
const themeToggle = document.querySelector("#themeToggle");
const printButton = document.querySelector("#printButton");
const skillItems = document.querySelectorAll(".skill");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

// 点击主题按钮时，在 body 上切换 dark 类名，从而触发 CSS 中的深色主题变量。
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // 根据当前主题更新按钮内容，让用户知道下一次点击会切到另一种状态。
  themeToggle.textContent = document.body.classList.contains("dark") ? "亮" : "暗";
});

// 调用浏览器原生打印功能，配合 CSS 的 @media print 可以生成清爽的纸质简历。
printButton.addEventListener("click", () => {
  window.print();
});

// 技能条动画：读取每个 .skill 上的 data-level，然后设置内部填充条宽度。
function animateSkills() {
  skillItems.forEach((skill) => {
    const level = skill.dataset.level;
    const fill = skill.querySelector(".skill-fill");

    fill.style.width = `${level}%`;
  });
}

// 使用 IntersectionObserver，让技能条滚动到可见区域时再启动动画。
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    animateSkills();
    observer.disconnect();
  });
}, {
  threshold: 0.28
});

// 只要页面里存在技能模块，就开始观察第一个技能元素。
if (skillItems.length > 0) {
  skillObserver.observe(skillItems[0]);
}

// 项目筛选：点击按钮后，只显示对应分类的项目。
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    // 更新按钮的 active 状态。
    filterButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    // 根据 data-category 控制项目卡片显示或隐藏。
    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
