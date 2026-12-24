
export async function onRequestDelete({ params, request, env }) {
  const password = request.headers.get("X-Admin-Password");

  if (!password || password !== env.ADMIN_PASSWORD) {
    return Response.json({ error: "غير مصرح" }, { status: 401 });
  }

  const id = Number(params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return Response.json({ error: "رقم الخبر غير صحيح" }, { status: 400 });
  }

  await env.DB.prepare("DELETE FROM news WHERE id = ?").bind(id).run();

  return Response.json({ success: true });
}
