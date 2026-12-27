// "use client";

// import React, {
//   ChangeEvent,
//   KeyboardEvent,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// export interface OtpVerificationInputProps {
//   length?: number;
//   value?: string;
//   onChange?: (otp: string) => void;
//   onComplete?: (otp: string) => void;
//   disabled?: boolean;
//   error?: string;
//   label?: string;
//   helperText?: string;
//   autoFocus?: boolean;
//   className?: string;
// }

// const OtpVerificationInput: React.FC<OtpVerificationInputProps> = ({
//   length = 6,
//   value = "",
//   onChange,
//   onComplete,
//   disabled = false,
//   error,
//   label = "Enter OTP",
//   helperText = "Enter the verification code",
//   autoFocus = true,
//   className = "",
// }) => {
//   const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

//   const [otpValues, setOtpValues] = useState<string[]>(
//     Array.from({ length }, (_, index) => value[index] || ""),
//   );

//   useEffect(() => {
//     const newValues = Array.from(
//       { length },
//       (_, index) => value[index] || "",
//     );

//     setOtpValues(newValues);
//   }, [value, length]);

//   useEffect(() => {
//     if (autoFocus && !disabled) {
//       inputRefs.current[0]?.focus();
//     }
//   }, [autoFocus, disabled]);

//   const updateOtp = (newValues: string[]) => {
//     setOtpValues(newValues);

//     const otp = newValues.join("");

//     onChange?.(otp);

//     if (
//       newValues.length === length &&
//       newValues.every((digit) => digit !== "")
//     ) {
//       onComplete?.(otp);
//     }
//   };

//   const handleChange = (
//     event: ChangeEvent<HTMLInputElement>,
//     index: number,
//   ) => {
//     const inputValue = event.target.value;
//     const numericValue = inputValue.replace(/\D/g, "");

//     if (!numericValue) {
//       const newValues = [...otpValues];
//       newValues[index] = "";
//       updateOtp(newValues);
//       return;
//     }

//     const newValues = [...otpValues];

//     if (numericValue.length > 1) {
//       const digits = numericValue
//         .slice(0, length - index)
//         .split("");

//       digits.forEach((digit, digitIndex) => {
//         newValues[index + digitIndex] = digit;
//       });

//       updateOtp(newValues);

//       const nextIndex = Math.min(
//         index + digits.length,
//         length - 1,
//       );

//       inputRefs.current[nextIndex]?.focus();

//       return;
//     }

//     newValues[index] = numericValue;

//     updateOtp(newValues);

//     if (index < length - 1) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handleKeyDown = (
//     event: KeyboardEvent<HTMLInputElement>,
//     index: number,
//   ) => {
//     if (event.key === "Backspace") {
//       if (otpValues[index]) {
//         const newValues = [...otpValues];
//         newValues[index] = "";
//         updateOtp(newValues);
//         return;
//       }

//       if (index > 0) {
//         const newValues = [...otpValues];
//         newValues[index - 1] = "";

//         updateOtp(newValues);
//         inputRefs.current[index - 1]?.focus();
//       }
//     }

//     if (event.key === "ArrowLeft" && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }

//     if (event.key === "ArrowRight" && index < length - 1) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handlePaste = (
//     event: React.ClipboardEvent<HTMLInputElement>,
//   ) => {
//     event.preventDefault();

//     const pastedText = event.clipboardData
//       .getData("text")
//       .replace(/\D/g, "")
//       .slice(0, length);

//     if (!pastedText) {
//       return;
//     }

//     const newValues = Array.from(
//       { length },
//       (_, index) => pastedText[index] || "",
//     );

//     updateOtp(newValues);

//     const focusIndex = Math.min(
//       pastedText.length,
//       length - 1,
//     );

//     inputRefs.current[focusIndex]?.focus();
//   };

//   return (
//     <div className={`w-full ${className}`}>
//       {/* Label */}
//       {label && (
//         <label className="mb-2 block text-sm font-extrabold text-[#142B49]">
//           {label}
//         </label>
//       )}

//       {/* Helper Text */}
//       {helperText && !error && (
//         <p className="mb-5 text-xs font-medium leading-relaxed text-[#777777]">
//           {helperText}
//         </p>
//       )}

//       {/* OTP Input Boxes */}
//       <div className="flex items-center justify-center gap-2.5 sm:gap-3">
//         {otpValues.map((digit, index) => (
//           <input
//             key={index}
//             ref={(element) => {
//               inputRefs.current[index] = element;
//             }}
//             type="text"
//             inputMode="numeric"
//             autoComplete={
//               index === 0 ? "one-time-code" : "off"
//             }
//             maxLength={1}
//             value={digit}
//             disabled={disabled}
//             onChange={(event) =>
//               handleChange(event, index)
//             }
//             onKeyDown={(event) =>
//               handleKeyDown(event, index)
//             }
//             onPaste={handlePaste}
//             aria-label={`OTP digit ${index + 1}`}
//             className={[
//               "h-12 w-10 rounded-xl border-2 bg-white text-center text-lg font-black text-[#142B49]",
//               "outline-none transition-all duration-200 sm:h-14 sm:w-12 sm:text-xl",
//               "focus:border-[#F47B20] focus:bg-[#FFF7F0] focus:ring-4 focus:ring-[#F47B20]/10",
//               error
//                 ? "border-red-400 focus:border-red-500 focus:ring-red-100"
//                 : "border-[#E9E2DC]",
//               disabled
//                 ? "cursor-not-allowed bg-[#F5F1ED] text-[#AAA39D]"
//                 : "hover:border-[#F4B27F]",
//             ].join(" ")}
//           />
//         ))}
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
//           >
//             <circle cx="12" cy="12" r="9" />
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 8v4"
//             />
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 16h.01"
//             />
//           </svg>

//           <span className="text-xs font-semibold leading-relaxed text-red-700">
//             {error}
//           </span>
//         </div>
//       )}

//       {/* Security Note */}
//       {!error && (
//         <div className="mt-4 flex items-center justify-center gap-2">
//           <span className="text-xs">🔒</span>
//           <p className="text-[10px] font-medium text-[#99918A]">
//             Your verification code is secure.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OtpVerificationInput;
























"use client";

import React, {
  ChangeEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface OtpVerificationInputProps {
  length?: number;
  value?: string;
  onChange?: (otp: string) => void;
  onComplete?: (otp: string) => void;
  disabled?: boolean;
  error?: string;
  label?: string;
  helperText?: string;
  autoFocus?: boolean;
  className?: string;
}

const OtpVerificationInput: React.FC<OtpVerificationInputProps> = ({
  length = 6,
  value = "",
  onChange,
  onComplete,
  disabled = false,
  error,
  label,
  helperText,
  autoFocus = true,
  className = "",
}) => {
  const { t } = useLanguage();

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const displayLabel = label === undefined
    ? t("otpEnterLabel")
    : label;

  const displayHelperText = helperText === undefined
    ? t("otpHelperText")
    : helperText;

  const [otpValues, setOtpValues] = useState<string[]>(
    Array.from({ length }, (_, index) => value[index] || ""),
  );

  useEffect(() => {
    const newValues = Array.from(
      { length },
      (_, index) => value[index] || "",
    );

    setOtpValues(newValues);
  }, [value, length]);

  useEffect(() => {
    if (autoFocus && !disabled) {
      inputRefs.current[0]?.focus();
    }
  }, [autoFocus, disabled]);

  const updateOtp = (newValues: string[]) => {
    setOtpValues(newValues);

    const otp = newValues.join("");

    onChange?.(otp);

    if (
      newValues.length === length &&
      newValues.every((digit) => digit !== "")
    ) {
      onComplete?.(otp);
    }
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const inputValue = event.target.value;
    const numericValue = inputValue.replace(/\D/g, "");

    if (!numericValue) {
      const newValues = [...otpValues];
      newValues[index] = "";
      updateOtp(newValues);
      return;
    }

    const newValues = [...otpValues];

    if (numericValue.length > 1) {
      const digits = numericValue
        .slice(0, length - index)
        .split("");

      digits.forEach((digit, digitIndex) => {
        newValues[index + digitIndex] = digit;
      });

      updateOtp(newValues);

      const nextIndex = Math.min(
        index + digits.length,
        length - 1,
      );

      inputRefs.current[nextIndex]?.focus();

      return;
    }

    newValues[index] = numericValue;

    updateOtp(newValues);

    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace") {
      if (otpValues[index]) {
        const newValues = [...otpValues];
        newValues[index] = "";
        updateOtp(newValues);
        return;
      }

      if (index > 0) {
        const newValues = [...otpValues];
        newValues[index - 1] = "";

        updateOtp(newValues);
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (
    event: React.ClipboardEvent<HTMLInputElement>,
  ) => {
    event.preventDefault();

    const pastedText = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!pastedText) {
      return;
    }

    const newValues = Array.from(
      { length },
      (_, index) => pastedText[index] || "",
    );

    updateOtp(newValues);

    const focusIndex = Math.min(
      pastedText.length,
      length - 1,
    );

    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {displayLabel && (
        <label className="mb-2 block text-sm font-extrabold text-[#142B49]">
          {displayLabel}
        </label>
      )}

      {/* Helper Text */}
      {displayHelperText && !error && (
        <p className="mb-5 text-xs font-medium leading-relaxed text-[#777777]">
          {displayHelperText}
        </p>
      )}

      {/* OTP Input Boxes */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3">
        {otpValues.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={
              index === 0 ? "one-time-code" : "off"
            }
            maxLength={1}
            value={digit}
            disabled={disabled}
            onChange={(event) =>
              handleChange(event, index)
            }
            onKeyDown={(event) =>
              handleKeyDown(event, index)
            }
            onPaste={handlePaste}
            aria-label={`${t("otpDigitLabel")} ${index + 1}`}
            className={[
              "h-12 w-10 rounded-xl border-2 bg-white text-center text-lg font-black text-[#142B49]",
              "outline-none transition-all duration-200 sm:h-14 sm:w-12 sm:text-xl",
              "focus:border-[#F47B20] focus:bg-[#FFF7F0] focus:ring-4 focus:ring-[#F47B20]/10",
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-[#E9E2DC]",
              disabled
                ? "cursor-not-allowed bg-[#F5F1ED] text-[#AAA39D]"
                : "hover:border-[#F4B27F]",
            ].join(" ")}
          />
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
          >
            <circle cx="12" cy="12" r="9" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16h.01"
            />
          </svg>

          <span className="text-xs font-semibold leading-relaxed text-red-700">
            {error}
          </span>
        </div>
      )}

      {/* Security Note */}
      {!error && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="text-xs">🔒</span>
          <p className="text-[10px] font-medium text-[#99918A]">
            {t("otpSecurityNote")}
          </p>
        </div>
      )}
    </div>
  );
};

export default OtpVerificationInput;
