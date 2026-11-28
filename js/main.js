// ===== 筛选功能 =====
let currentChild = 'all';
let currentType = 'all';

// 孩子筛选
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentChild = btn.dataset.filter;
    filterCards();
  });
});

// 类型筛选
document.querySelectorAll('.type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentType = btn.dataset.type;
    filterCards();
  });
});

function filterCards() {
  const cards = document.querySelectorAll('.card');
  let visible = 0;

  cards.forEach((card, i) => {
    const matchChild = currentChild === 'all' || card.dataset.child === currentChild;
    const matchType  = currentType  === 'all' || card.dataset.type  === currentType;
    const show = matchChild && matchType;

    card.style.display = show ? '' : 'none';
    if (show) {
      card.style.animationDelay = (visible * 0.05) + 's';
      card.style.animation = 'none';
      void card.offsetWidth; // 重排触发动画
      card.style.animation = '';
      visible++;
    }
  });

  document.getElementById('emptyState').style.display = visible === 0 ? 'block' : 'none';
}

// ===== 作文展开/收起 =====
function openEssay(btn) {
  const card = btn.closest('.card');
  const preview = card.querySelector('.essay-preview');
  const full    = card.querySelector('.essay-full');
  const isOpen  = full.style.display !== 'none';

  full.style.display    = isOpen ? 'none' : 'block';
  preview.style.display = isOpen ? 'block' : 'none';
  btn.textContent       = isOpen ? '阅读全文 →' : '← 收起';
}

// ===== 图片灯箱 =====
document.querySelectorAll('.card-img-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    const img     = wrap.querySelector('img');
    const title   = wrap.closest('.card').querySelector('.card-title')?.textContent || '';
    if (!img || wrap.classList.contains('no-img')) return;

    document.getElementById('lightboxImg').src     = img.src;
    document.getElementById('lightboxCaption').textContent = title;
    document.getElementById('lightbox').classList.add('open');
  });
});

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ESC 关闭灯箱
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== 平滑滚动 =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
