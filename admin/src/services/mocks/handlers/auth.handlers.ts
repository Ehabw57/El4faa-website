import { delay, http, HttpResponse } from "msw";
import { API_BASE_URL } from "../../../lib/config";

const MOCK_ADMIN = { username: "admin", password: "password" };

// الجلسة في الذاكرة بس. لو عملت Refresh هتتمسح (زي جلسة منتهية)
let isLoggedIn = false;

function errorResponse(
  status: number,
  code: string,
  message: string,
  fields?: Record<string, string>,
) {
  return HttpResponse.json({ error: { code, message, fields } }, { status });
}

export const authHandlers = [
  http.post(`${API_BASE_URL}/auth/login`, async ({ request }) => {
    await delay(400);

    const { username, password } = (await request.json()) as {
      username?: string;
      password?: string;
    };

    const fields: Record<string, string> = {};
    if (!username) fields.username = "هذا الحقل مطلوب";
    if (!password) fields.password = "هذا الحقل مطلوب";

    if (Object.keys(fields).length > 0) {
      return errorResponse(
        400,
        "VALIDATION_ERROR",
        "يرجى مراجعة البيانات المدخلة",
        fields,
      );
    }

    if (username !== MOCK_ADMIN.username || password !== MOCK_ADMIN.password) {
      return errorResponse(
        401,
        "INVALID_CREDENTIALS",
        "اسم المستخدم أو كلمة المرور غير صحيحة",
      );
    }

    isLoggedIn = true;
    return HttpResponse.json({ username: MOCK_ADMIN.username });
  }),

  http.get(`${API_BASE_URL}/auth/me`, async () => {
    await delay(200);

    if (!isLoggedIn) {
      return errorResponse(401, "UNAUTHORIZED", "يجب تسجيل الدخول أولاً");
    }

    return HttpResponse.json({ authenticated: true });
  }),

  http.post(`${API_BASE_URL}/auth/logout`, async () => {
    await delay(200);
    isLoggedIn = false;
    return new HttpResponse(null, { status: 200 });
  }),
];
