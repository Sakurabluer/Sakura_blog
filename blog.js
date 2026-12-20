const menu = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
toggle.onclick = () => {
  toggle.setAttribute('aria-expanded', String(menu.classList.toggle('open')));
};

document.querySelector('#mode').onclick = () => {
  const root = document.documentElement;
  root.dataset.dark = root.dataset.dark === 'yes' ? 'no' : 'yes';
  try { localStorage.setItem('hanami-dark', root.dataset.dark); } catch {}
};

const finder = document.querySelector('#finder');
const input = finder.querySelector('input');
const results = document.querySelector('#results');
const indexUrl = new URL(finder.dataset.index, location.href);
let posts;

function showResults() {
  if (!posts) return;
  const query = input.value.trim().toLowerCase();
  results.replaceChildren();
  for (const post of posts) {
    if (!`${post.title} ${post.keywords}`.toLowerCase().includes(query)) continue;
    const link = document.createElement('a');
    link.href = new URL('./' + post.path, indexUrl);
    link.textContent = post.title;
    results.append(link);
  }
  if (!results.childElementCount) results.textContent = '没有找到相关文章';
}

input.oninput = showResults;
finder.onclick = event => { if (event.target === finder) finder.close(); };
document.querySelector('#search').onclick = async () => {
  finder.showModal();
  input.select();
  if (posts) return;
  results.textContent = '正在加载…';
  try {
    const response = await fetch(indexUrl);
    if (!response.ok) throw new Error(response.status);
    posts = await response.json();
    showResults();
  } catch {
    results.textContent = '搜索索引加载失败，请稍后重试';
  }
};
