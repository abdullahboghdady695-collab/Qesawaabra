/* ============================================================
   منطق الموقع: بناء الصفحة الرئيسية وصفحة القصة من stories.js
   ============================================================ */

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- بناء الصفحة الرئيسية ---------- */
function buildHomePage() {
  const wrapper = document.getElementById("categories-wrapper");
  if (!wrapper) return;

  const order = ["prophet", "companions", "modern"];

  order.forEach((catKey) => {
    const catStories = STORIES.filter((s) => s.category === catKey);

    const box = document.createElement("section");
    box.className = "category-box";

    const h2 = document.createElement("h2");
    h2.className = "category-title";
    h2.textContent = CATEGORIES[catKey];
    box.appendChild(h2);

    const list = document.createElement("ul");
    list.className = "subtitle-list";

    if (catStories.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-note";
      empty.textContent = "لا توجد قصص مضافة بعد في هذا القسم.";
      list.appendChild(empty);
    } else {
      catStories.forEach((story) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.className = "subtitle-link";
        a.href = `story.html?id=${encodeURIComponent(story.id)}`;
        a.textContent = story.title;
        li.appendChild(a);
        list.appendChild(li);
      });
    }

    box.appendChild(list);
    wrapper.appendChild(box);
  });
}

/* ---------- بناء صفحة القصة ---------- */
function buildStoryPage() {
  const contentDiv = document.getElementById("story-content");
  if (!contentDiv) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const story = STORIES.find((s) => s.id === id);

  if (!story) {
    contentDiv.innerHTML = `
      <div class="not-found">
        <p>عذرًا، لم يتم العثور على هذه القصة.</p>
      </div>`;
    return;
  }

  // تحديث عنوان الصفحة والوصف لأغراض SEO
  document.getElementById("page-title").textContent = `${story.title} | قصة وعبرة`;
  const metaDesc = document.getElementById("meta-description");
  const descText = story.summary && story.summary.trim() !== ""
    ? story.summary
    : story.content.slice(0, 140).replace(/\s+/g, " ");
  if (metaDesc) metaDesc.setAttribute("content", descText);

  const canonical = document.getElementById("canonical-link");
  if (canonical) canonical.href = canonical.href.split("?")[0] + `?id=${encodeURIComponent(story.id)}`;

  const paragraphs = story.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("");

  contentDiv.innerHTML = `
    <h1 class="story-title">${escapeHtml(story.title)}</h1>
    <div class="story-category-tag">${escapeHtml(CATEGORIES[story.category] || "")}</div>
    <div class="story-box">
      <div class="story-text">${paragraphs}</div>
    </div>
  `;
}

/* ---------- تشغيل حسب الصفحة الحالية ---------- */
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("categories-wrapper")) {
    buildHomePage();
  }
  if (document.getElementById("story-content")) {
    buildStoryPage();
  }
});
