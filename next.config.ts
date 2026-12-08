import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // يسمح بفتح خادم التطوير من عنوان الشبكة (بيئة التطوير فقط)
  allowedDevOrigins: ["169.254.169.242"],
  // يثبّت جذر المشروع لوجود package-lock.json آخر في مجلد المستخدم
  turbopack: { root: __dirname },
  // رابط "رحلة المشروع" يفتح خطوة متطلبات المشروع
  async redirects() {
    return [
      { source: "/journey", destination: "/journey/requirements", permanent: false },
      // التأسيس الحكومي صار جزءاً من الخطوة 1
      { source: "/journey/government", destination: "/journey/discover", permanent: false },
    ];
  },
};

export default nextConfig;
