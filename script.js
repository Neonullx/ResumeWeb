// document.querySelector 会根据 CSS 选择器找到页面中的第一个匹配元素。
// 这里把需要操作的 DOM 元素先保存到变量里，后面就不用重复查找。
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const themeToggle = document.querySelector("#themeToggle");

/**
 * 根据用户输入的文字创建一条新的清单项。
 *
 * @param {string} text - 用户输入的学习目标。
 * @returns {HTMLLIElement} 创建好的 li 元素。
 */
function createTodoItem(text) {
  // 创建 li 元素，它会作为 ul 里的一个列表项。
  const item = document.createElement("li");

  // 创建 span 元素，用来放清单项的文字。
  const label = document.createElement("span");

  // 创建 button 元素，用来删除这一条清单项。
  const removeButton = document.createElement("button");

  // textContent 会把文本安全地放进元素中，不会当成 HTML 执行。
  label.textContent = text;

  // 明确按钮类型，避免它在表单环境里意外触发表单提交。
  removeButton.type = "button";
  removeButton.textContent = "删除";

  // aria-label 可以帮助屏幕阅读器理解按钮用途。
  removeButton.setAttribute("aria-label", "删除这一项");

  // 给删除按钮绑定点击事件。
  // 点击后调用 item.remove()，把当前 li 从页面中移除。
  removeButton.addEventListener("click", () => {
    item.remove();
  });

  // 把文字和按钮放进 li。
  item.append(label, removeButton);

  // 把完整的 li 返回给调用方。
  return item;
}

// 监听表单提交事件。
// 用户点击“添加”按钮，或者在输入框里按 Enter，都会触发 submit。
todoForm.addEventListener("submit", (event) => {
  // 阻止浏览器默认提交表单。
  // 如果不阻止，页面可能会刷新，刚添加的数据就看不到了。
  event.preventDefault();

  // trim() 会去掉输入内容前后的空格。
  const value = todoInput.value.trim();

  // 如果用户什么都没输入，就让输入框重新获得焦点，并结束函数。
  if (value === "") {
    todoInput.focus();
    return;
  }

  // 用输入内容创建新的 li，然后追加到 ul 列表末尾。
  todoList.append(createTodoItem(value));

  // 添加完成后清空输入框，方便继续输入下一条。
  todoInput.value = "";

  // 让输入框保持聚焦，用户可以直接继续打字。
  todoInput.focus();
});

// 页面一开始就有两条默认清单。
// 这里给这些已有的删除按钮也绑定点击事件。
todoList.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    // closest("li") 会向上寻找最近的 li 父元素，然后删除它。
    button.closest("li").remove();
  });
});

// 监听主题切换按钮的点击事件。
themeToggle.addEventListener("click", () => {
  // classList.toggle("dark") 的意思是：
  // 如果 body 已经有 dark 类名，就移除它；
  // 如果 body 没有 dark 类名，就添加它。
  // CSS 里的 body.dark 会根据这个类名切换深色主题变量。
  document.body.classList.toggle("dark");
});
