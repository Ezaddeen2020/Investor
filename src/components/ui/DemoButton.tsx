"use client";

import { useState, type ComponentProps } from "react";
import { Button } from "./Button";

/** زر لميزة تحتاج الباك اند: يوضّح ذلك للمستخدم بدل أن يبدو معطلاً. */
export function DemoButton({ children, ...props }: ComponentProps<typeof Button>) {
  const [clicked, setClicked] = useState(false);
  return (
    <Button {...props} onClick={() => setClicked(true)} aria-live="polite">
      {clicked ? "تتوفر بعد ربط الخادم" : children}
    </Button>
  );
}
