// import React from "react";

// export interface ButtonProps
//   extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   children: React.ReactNode;
//   variant?: "primary" | "secondary" | "outline" | "danger" | "success";
//   size?: "small" | "medium" | "large";
//   fullWidth?: boolean;
//   loading?: boolean;
// }

// const Button: React.FC<ButtonProps> = ({
//   children,
//   variant = "primary",
//   size = "medium",
//   fullWidth = false,
//   loading = false,
//   disabled,
//   className = "",
//   type = "button",
//   ...props
// }) => {
//   const baseStyles = `
//     inline-flex items-center justify-center gap-2
//     rounded-xl font-semibold tracking-wide
//     transition-all duration-200 ease-in-out
//     focus-visible:outline-none
//     focus-visible:ring-2 focus-visible:ring-offset-2
//     active:scale-[0.97]
//     disabled:cursor-not-allowed
//     disabled:opacity-50
//     disabled:shadow-none
//     disabled:active:scale-100
//   `;

//   const variantStyles = {
//     primary: `
//       bg-[#F47B20] text-white
//       shadow-md shadow-orange-200/60
//       hover:bg-[#D96510]
//       hover:shadow-lg hover:shadow-orange-200/70
//       focus-visible:ring-[#F47B20]
//     `,
//     secondary: `
//       border border-[#F0E5DC]
//       bg-[#FFFAF6] text-[#142B49]
//       hover:border-orange-200
//       hover:bg-orange-50
//       focus-visible:ring-orange-300
//     `,
//     outline: `
//       border-2 border-[#F47B20]
//       bg-white text-[#D96510]
//       hover:bg-orange-50
//       hover:border-[#D96510]
//       focus-visible:ring-[#F47B20]
//     `,
//     danger: `
//       bg-red-600 text-white
//       shadow-sm shadow-red-200
//       hover:bg-red-700
//       hover:shadow-md
//       focus-visible:ring-red-500
//     `,
//     success: `
//       bg-green-600 text-white
//       shadow-sm shadow-green-200
//       hover:bg-green-700
//       hover:shadow-md
//       focus-visible:ring-green-500
//     `,
//   };

//   const sizeStyles = {
//     small: "min-h-9 px-3.5 py-2 text-sm",
//     medium: "min-h-11 px-5 py-2.5 text-sm sm:text-base",
//     large: "min-h-12 px-6 py-3 text-base sm:text-lg",
//   };

//   const widthStyle = fullWidth ? "w-full" : "";

//   return (
//     <button
//       type={type}
//       disabled={disabled || loading}
//       aria-busy={loading || undefined}
//       className={`
//         ${baseStyles}
//         ${variantStyles[variant]}
//         ${sizeStyles[size]}
//         ${widthStyle}
//         ${className}
//       `}
//       {...props}
//     >
//       {loading ? (
//         <>
//           <span
//             className="
//               h-4 w-4 shrink-0
//               animate-spin rounded-full
//               border-2 border-current
//               border-t-transparent
//             "
//             aria-hidden="true"
//           />
//           <span>Loading...</span>
//         </>
//       ) : (
//         children
//       )}
//     </button>
//   );
// };

// export default Button;










import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "danger" | "success";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "medium",
  fullWidth = false,
  loading = false,
  disabled,
  className = "",
  type = "button",
  ...props
}) => {
  const { t } = useLanguage();

  const baseStyles = `
    inline-flex items-center justify-center gap-2
    rounded-xl font-semibold tracking-wide
    transition-all duration-200 ease-in-out
    focus-visible:outline-none
    focus-visible:ring-2 focus-visible:ring-offset-2
    active:scale-[0.97]
    disabled:cursor-not-allowed
    disabled:opacity-50
    disabled:shadow-none
    disabled:active:scale-100
  `;

  const variantStyles = {
    primary: `
      bg-[#F47B20] text-white
      shadow-md shadow-orange-200/60
      hover:bg-[#D96510]
      hover:shadow-lg hover:shadow-orange-200/70
      focus-visible:ring-[#F47B20]
    `,
    secondary: `
      border border-[#F0E5DC]
      bg-[#FFFAF6] text-[#142B49]
      hover:border-orange-200
      hover:bg-orange-50
      focus-visible:ring-orange-300
    `,
    outline: `
      border-2 border-[#F47B20]
      bg-white text-[#D96510]
      hover:bg-orange-50
      hover:border-[#D96510]
      focus-visible:ring-[#F47B20]
    `,
    danger: `
      bg-red-600 text-white
      shadow-sm shadow-red-200
      hover:bg-red-700
      hover:shadow-md
      focus-visible:ring-red-500
    `,
    success: `
      bg-green-600 text-white
      shadow-sm shadow-green-200
      hover:bg-green-700
      hover:shadow-md
      focus-visible:ring-green-500
    `,
  };

  const sizeStyles = {
    small: "min-h-9 px-3.5 py-2 text-sm",
    medium: "min-h-11 px-5 py-2.5 text-sm sm:text-base",
    large: "min-h-12 px-6 py-3 text-base sm:text-lg",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${widthStyle}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <>
          <span
            className="
              h-4 w-4 shrink-0
              animate-spin rounded-full
              border-2 border-current
              border-t-transparent
            "
            aria-hidden="true"
          />
          <span>{t("loading")}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
