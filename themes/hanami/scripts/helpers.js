const icons = {
  home: 'M3 10 12 3l9 7v10H15v-6H9v6H3z',
  archive: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
  folder: 'M3 6a1 1 0 0 1 1-1h6l2 3h8a1 1 0 0 1 1 1v10H3z',
  tag: 'M3 4h9l9 9-8 8-10-10zM8 8h.1',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  moon: 'M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  menu: 'M3 5h18M3 12h18M3 19h18',
  close: 'M5 5l14 14M5 19 19 5',
  date: 'M3 6h18v15H3zM7 3v5m10-5v5M3 11h18',
  book: 'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14',
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  bell: 'M3 18h18l-2-4v-4a7 7 0 0 0-14 0v4zm7 3h4M12 3V2'
};

hexo.extend.helper.register('icon', name =>
  `<svg class="icon ${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`
);

// Hexo 在没有文章时跳过分页生成，仍需保留首页和归档。
hexo.extend.generator.register('hanami-empty', ({ posts }) => {
  if (!posts.length) return [
    { path: 'index.html', layout: 'index', data: { __index: true, posts } },
    { path: `${hexo.config.archive_dir}/index.html`, layout: 'archive', data: { archive: true, posts } }
  ];
});

hexo.extend.generator.register('hanami-search', ({ posts }) => ({
  path: 'search.json',
  data: JSON.stringify(posts.sort('date', -1).map(post => ({
    title: post.title || '无题',
    path: post.path,
    keywords: [...post.categories.map(c => c.name), ...post.tags.map(t => t.name)].join(' ')
  })))
}));
