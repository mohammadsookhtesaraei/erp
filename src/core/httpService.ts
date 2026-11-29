import axios from "axios";
import { getSession } from "next-auth/react";
import { toast } from "sonner";
import { handleApiError } from "@/core/utils/handleApiError";

// ساخت یک نمونه Axios با آدرس اصلی Strapi
export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STRAPI_URL,
});

// قبل از ارسال هر درخواست، توکن 
// JWT کاربر را از سشن دریافت می‌کند
axiosInstance.interceptors.request.use(async (config) => {
  const session = await getSession();

  // اگر کاربر وارد شده باشد، توکن را به هدر درخواست اضافه می‌کند
  if (session?.jwt) {
    config.headers.Authorization = `Bearer ${session.jwt}`;
  }

  return config;
});

// پاسخ‌های دریافتی از سرور را بررسی می‌کند
axiosInstance.interceptors.response.use(
  // اگر درخواست موفق باشد، پاسخ را بدون تغییر برمی‌گرداند
  (response) => response,

  // اگر درخواست خطا داشته باشد، پیام مناسب را استخراج و نمایش می‌دهد
  (error) => {
    const errorMessage = handleApiError(error);

    // نمایش خودکار پیام خطا با استفاده از Toast
    toast.error(errorMessage);

    // ارسال مجدد خطا برای مدیریت آن در catch
    return Promise.reject(error);
  }
);

export default axiosInstance;