const titles = {
  1: "Insert",
  2: "Insert",
  3: "Insert"
};
document.querySelectorAll('[data-article-title]').forEach(el=>{el.textContent=titles[el.dataset.articleTitle]});