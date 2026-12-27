"use client";

import React from "react";

export interface ScreenWrapperProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  showTitle?: boolean;
  padding?: boolean;
  centered?: boolean;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  className = "",
  title,
  showTitle = false,
  padding = true,
  centered = false,
}) => {
  const paddingStyle = padding
    ? "px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8"
    : "";

  const centeredStyle = centered
    ? "flex min-h-[calc(100vh-64px)] items-center justify-center"
    : "";

  return (
    <main
      className={`
        min-h-screen w-full
        bg-[#FFFAF6]
        ${paddingStyle}
        ${centeredStyle}
        ${className}
      `}
    >
      <div className="mx-auto w-full max-w-7xl">
        {showTitle && title && (
          <div className="mb-7">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-6 w-1.5 rounded-full bg-[#F47B20]" />
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D96510]">
                JU Captain
              </span>
            </div>

            <h1 className="
              text-2xl font-extrabold
              tracking-tight text-[#142B49]
              sm:text-3xl lg:text-4xl
            ">
              {title}
            </h1>

            <div className="mt-4 h-1 w-14 rounded-full bg-[#F47B20]" />
          </div>
        )}

        {children}
      </div>
    </main>
  );
};

export default ScreenWrapper;