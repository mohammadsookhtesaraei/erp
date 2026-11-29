
import axios from "axios";

// ساختار خطای استاندارد 
// Strapi
interface StrapiErrorResponse {
  error?: {
    message?: string;
  };
  message?: string;
}

// استخراج پیام خطا به‌صورت 
// Type Safe
export function handleApiError(
  error: unknown,
  defaultMessage = "Something went wrong"
): string {
  if (!error) return defaultMessage;

  // بررسی خطای 
  // Axios 
  // و دریافت پیام خطای 
  // Strapi
  if (axios.isAxiosError<StrapiErrorResponse>(error)) {
    return (
      error.response?.data?.error?.message ||
      error.response?.data?.message ||
      error.message ||
      defaultMessage
    );
  }

  // بررسی خطاهای معمولی 
  // JavaScript
  if (error instanceof Error) {
    return error.message || defaultMessage;
  }

  // بررسی خطای 
  // Strapi
  //  بدون Axios
  if (
    typeof error === "object" &&
    error !== null &&
    "error" in error
  ) {
    const strapiError = error as StrapiErrorResponse;

    if (typeof strapiError.error?.message === "string") {
      return strapiError.error.message;
    }
  }

  return defaultMessage;
}
