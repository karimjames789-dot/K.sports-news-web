
export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      "SELECT * FROM news ORDER BY created_at DESC"
    ).all();

    return Response.json(results);
  } catch (error) {
    return Response.json(
      { error: "تعذر تحميل الأخبار" },
      { status: 500 }
    );
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const password = request.headers.get("X-Admin-Password");

    if (!password || password !== env.ADMIN_PASSWORD) {
      return Response.json({ error: "غير مصرح" }, { status: 401 });
    }

    const body = await request.json();

    if (!body.title || !body.content) {
      return Response.json({ error: "البيانات ناقصة" }, { status: 400 });
    }

    await env.DB.prepare(
      "INSERT INTO news (title, content, category, created_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)"
    ).bind(
      body.title,
      body.content,
      body.category || "رياضة"
    ).run();

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: "حدث خطأ أثناء النشر" }, { status: 500 });
  }
}
