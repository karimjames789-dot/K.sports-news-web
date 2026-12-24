
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("login");
const loginMessage = document.getElementById("loginMessage");
const dashboard = document.getElementById("dashboard");
const newsForm = document.getElementById("newsForm");
const newsContainer = document.getElementById("news");

let adminPassword = "";

loginButton.addEventListener("click", async () => {
  adminPassword = passwordInput.value;

  try {
    const response = await fetch("/api/admin-check", {
      method: "POST",
      headers: { "X-Admin-Password": adminPassword }
    });

    const result = await response.json();

    if (result.success) {
      loginMessage.textContent = "تم تسجيل الدخول بنجاح";
      dashboard.hidden = false;
      loadAdminNews();
    } else {
      loginMessage.textContent = "كلمة المرور غير صحيحة";
    }
  } catch {
    loginMessage.textContent = "تعذر الاتصال بالموقع";
  }
});

async function loadAdminNews() {
  try {
    const response = await fetch("/api/news");
    const items = await response.json();

    newsContainer.replaceChildren();

    items.forEach(item => {
      const card = document.createElement("article");
      card.className = "news-card";
      card.style.padding = "15px";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const category = document.createElement("p");
      category.textContent = item.category || "رياضة";

      const removeButton = document.createElement("button");
      removeButton.textContent = "حذف الخبر";

      removeButton.addEventListener("click", async () => {
        if (!confirm("هل تريد حذف هذا الخبر؟")) return;

        const result = await fetch(`/api/news/${item.id}`, {
          method: "DELETE",
          headers: { "X-Admin-Password": adminPassword }
        });

        if (result.ok) loadAdminNews();
        else alert("تعذر حذف الخبر");
      });

      card.append(title, category, removeButton);
      newsContainer.append(card);
    });
  } catch {
    newsContainer.textContent = "تعذر تحميل الأخبار";
  }
}

newsForm.addEventListener("submit", async event => {
  event.preventDefault();

  const message = document.getElementById("message");

  try {
    const response = await fetch("/api/news", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Password": adminPassword
      },
      body: JSON.stringify({
        title: document.getElementById("title").value,
        category: document.getElementById("category").value,
        content: document.getElementById("content").value
      })
    });

    if (response.ok) {
      message.textContent = "تم نشر الخبر بنجاح";
      newsForm.reset();
      loadAdminNews();
    } else {
      message.textContent = "تعذر نشر الخبر";
    }
  } catch {
    message.textContent = "تعذر الاتصال بالموقع";
  }
});
