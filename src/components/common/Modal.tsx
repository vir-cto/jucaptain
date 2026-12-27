// "use client";

// import React, { useEffect } from "react";

// export interface ModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   title?: string;
//   children: React.ReactNode;
//   size?: "small" | "medium" | "large";
//   showCloseButton?: boolean;
//   closeOnOverlayClick?: boolean;
//   className?: string;
// }

// const Modal: React.FC<ModalProps> = ({
//   isOpen,
//   onClose,
//   title,
//   children,
//   size = "medium",
//   showCloseButton = true,
//   closeOnOverlayClick = true,
//   className = "",
// }) => {
//   useEffect(() => {
//     if (!isOpen) {
//       return;
//     }

//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         onClose();
//       }
//     };

//     document.addEventListener("keydown", handleEscape);
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.removeEventListener("keydown", handleEscape);
//       document.body.style.overflow = "";
//     };
//   }, [isOpen, onClose]);

//   if (!isOpen) {
//     return null;
//   }

//   const sizeStyles = {
//     small: "max-w-sm",
//     medium: "max-w-lg",
//     large: "max-w-2xl",
//   };

//   const handleOverlayClick = (
//     event: React.MouseEvent<HTMLDivElement>
//   ) => {
//     if (event.target === event.currentTarget && closeOnOverlayClick) {
//       onClose();
//     }
//   };

//   return (
//     <div
//       className="
//         fixed inset-0 z-50
//         flex items-center justify-center
//         overflow-y-auto
//         bg-[#07152D]/70
//         p-3 sm:p-5
//         backdrop-blur-md
//       "
//       onMouseDown={handleOverlayClick}
//       role="presentation"
//     >
//       <div
//         className={`
//           my-auto w-full ${sizeStyles[size]}
//           overflow-hidden rounded-3xl
//           border border-[#F0E5DC]
//           bg-white
//           shadow-[0_25px_80px_rgba(7,21,45,0.25)]
//           ${className}
//         `}
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby={title ? "modal-title" : undefined}
//       >
//         {(title || showCloseButton) && (
//           <div className="
//             relative flex items-center justify-between
//             gap-3 overflow-hidden
//             border-b border-white/10
//             bg-[#142B49]
//             px-5 py-4 sm:px-6 sm:py-5
//           ">
//             <div className="
//               absolute -right-8 -top-12
//               h-32 w-32 rounded-full
//               bg-white/5
//             " />

//             {title ? (
//               <div className="relative min-w-0">
//                 <h2
//                   id="modal-title"
//                   className="
//                     text-lg font-extrabold
//                     tracking-tight text-white
//                     sm:text-xl
//                   "
//                 >
//                   {title}
//                 </h2>
//                 <div className="mt-2 h-1 w-10 rounded-full bg-[#F47B20]" />
//               </div>
//             ) : (
//               <div />
//             )}

//             {showCloseButton && (
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="
//                   relative flex h-9 w-9 shrink-0
//                   items-center justify-center
//                   rounded-xl border border-white/15
//                   bg-white/10
//                   text-xl text-white
//                   transition-all duration-200
//                   hover:bg-white/20
//                   focus:outline-none
//                   focus:ring-2 focus:ring-[#F47B20]
//                   active:scale-95
//                 "
//                 aria-label="Close modal"
//               >
//                 ×
//               </button>
//             )}
//           </div>
//         )}

//         <div className="
//           max-h-[calc(100vh-130px)]
//           overflow-y-auto
//           bg-white
//           px-4 py-5
//           sm:px-6 sm:py-6
//         ">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Modal;









"use client";

import React, { useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "small" | "medium" | "large";
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
  showCloseButton = true,
  closeOnOverlayClick = true,
  className = "",
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const sizeStyles = {
    small: "max-w-sm",
    medium: "max-w-lg",
    large: "max-w-2xl",
  };

  const handleOverlayClick = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (event.target === event.currentTarget && closeOnOverlayClick) {
      onClose();
    }
  };

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        overflow-y-auto
        bg-[#07152D]/70
        p-3 sm:p-5
        backdrop-blur-md
      "
      onMouseDown={handleOverlayClick}
      role="presentation"
    >
      <div
        className={`
          my-auto w-full ${sizeStyles[size]}
          overflow-hidden rounded-3xl
          border border-[#F0E5DC]
          bg-white
          shadow-[0_25px_80px_rgba(7,21,45,0.25)]
          ${className}
        `}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {(title || showCloseButton) && (
          <div
            className="
              relative flex items-center justify-between
              gap-3 overflow-hidden
              border-b border-white/10
              bg-[#142B49]
              px-5 py-4 sm:px-6 sm:py-5
            "
          >
            <div
              className="
                absolute -right-8 -top-12
                h-32 w-32 rounded-full
                bg-white/5
              "
            />

            {title ? (
              <div className="relative min-w-0">
                <h2
                  id="modal-title"
                  className="
                    text-lg font-extrabold
                    tracking-tight text-white
                    sm:text-xl
                  "
                >
                  {title}
                </h2>

                <div className="mt-2 h-1 w-10 rounded-full bg-[#F47B20]" />
              </div>
            ) : (
              <div />
            )}

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="
                  relative flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-xl border border-white/15
                  bg-white/10
                  text-xl text-white
                  transition-all duration-200
                  hover:bg-white/20
                  focus:outline-none
                  focus:ring-2 focus:ring-[#F47B20]
                  active:scale-95
                "
                aria-label={t("closeModal")}
              >
                ×
              </button>
            )}
          </div>
        )}

        <div
          className="
            max-h-[calc(100vh-130px)]
            overflow-y-auto
            bg-white
            px-4 py-5
            sm:px-6 sm:py-6
          "
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
