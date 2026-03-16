"use client";
import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    window.location.href = "/onboarding";
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(180deg, #FAFAF8 0%, #F0F5F3 50%, #E8F0EC 100%)",
      }}
    >
      <div
        className="w-8 h-8 rounded-full"
        style={{
          border: "3px solid rgba(107, 144, 128, 0.2)",
          borderTopColor: "#6B9080",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
