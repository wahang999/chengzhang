# 成长必由之路 🌱

朵朵和瑞瑞的作品展示网站。

## 文件结构

```
chenzhang-website/
├── index.html          # 主页
├── css/
│   └── style.css       # 样式
├── js/
│   └── main.js         # 交互逻辑
├── images/
│   ├── duoduo/         # 朵朵的图片放这里
│   └── ruirui/         # 瑞瑞的图片放这里
└── README.md
```

## 如何添加新作品

打开 `index.html`，找到 `<!-- ===== 示例作品 ===== -->` 区域，
复制下面的模板，粘贴在 `</div><!-- 关闭 gallery-grid -->` 之前：

### 图片/绘画/照片模板

```html
<div class="card" data-child="duoduo" data-type="painting">
  <div class="card-img-wrap">
    <img src="images/duoduo/你的图片文件名.jpg" alt="图片描述" onerror="this.parentElement.classList.add('no-img')" />
    <div class="img-placeholder">🎨</div>
  </div>
  <div class="card-body">
    <div class="card-meta">
      <span class="tag duoduo">朵朵</span>
      <span class="tag type-tag">绘画</span>
      <span class="date">2026年XX月</span>
    </div>
    <h3 class="card-title">作品名称</h3>
    <p class="card-desc">这里写一句简短的描述。</p>
  </div>
</div>
```

**参数说明：**
- `data-child`：`duoduo`（朵朵）或 `ruirui`（瑞瑞）
- `data-type`：`painting`（绘画）/ `essay`（作文）/ `photo`（照片）/ `other`（其他）
- `<span class="tag duoduo">朵朵</span>`：朵朵用 `duoduo`，瑞瑞用 `ruirui`

### 作文模板

```html
<div class="card essay-card" data-child="ruirui" data-type="essay">
  <div class="card-body">
    <div class="card-meta">
      <span class="tag ruirui">瑞瑞</span>
      <span class="tag type-tag">作文</span>
      <span class="date">2026年XX月</span>
    </div>
    <h3 class="card-title">《作文题目》</h3>
    <div class="essay-preview">
      <p>这里写作文的开头几句，作为预览……</p>
    </div>
    <button class="read-btn" onclick="openEssay(this)">阅读全文 →</button>
    <div class="essay-full" style="display:none;">
      <p>这里写作文全文第一段。</p>
      <p>这里写作文全文第二段。</p>
    </div>
  </div>
</div>
```

## 图片上传方式

把图片放到对应文件夹：
- 朵朵的图片 → `images/duoduo/`
- 瑞瑞的图片 → `images/ruirui/`

图片名称建议用英文或数字，例如：`painting1.jpg`、`photo-20261101.jpg`
