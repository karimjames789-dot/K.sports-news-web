
export async function onRequestPost({ request, env }) {
  const password = request.headers.get("X-Admin-Password");

  if (!password || password !== env.ADMIN_PASSWORD) {
    return Response.json({
      success: false,
      message: "كلمة المرور غير صحيحة"
    }, { status: 401 });
  }

  return Response.json({
    success: true,
    message: "تم التحقق بنجاح"
  });
}
