
async function loadNews() {
  const container = document.getElementById("news");

  try {
    const response = await fetch("/api/news");
    if (!response.ok) throw new Error("News unavailable");

    const news = await response.json();
    container.innerHTML = "";

    if (!Array.isArray(news) || news.length === 0) {
      container.innerHTML = "<p>لا توجد أخبار منشورة حاليًا.</p>";
      return;
    }

    news.forEach(item => {
      const card = document.createElement("article");
      card.className = "news-card";

      const image = document.createElement("div");
      image.className = "news-image";
      image.textContent = "⚽";

      const content = document.createElement("div");
      content.className = "news-content";

      const category = document.createElement("span");
      category.className = "category";
      category.textContent = item.category || "رياضة";

      const title = document.createElement("h3");
      title.textContent = item.title || "خبر رياضي";

      const description = document.createElement("p");
      description.textContent = item.content || item.description || "";

      content.append(category, title, description);
      card.append(image, content);
      container.append(card);
    });
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>تعذر تحميل الأخبار حاليًا.</p>";
  }
}

loadNews();
