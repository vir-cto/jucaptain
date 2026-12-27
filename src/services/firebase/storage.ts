"use client";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { storage } from "@/lib/firebase";
export default storage;

export interface UploadCaptainDocumentResult {
  storagePath: string;
  downloadUrl: string;
  fileName: string;
}

export async function uploadCaptainDocument(
  captainId: string,
  documentType: string,
  file: File,
): Promise<UploadCaptainDocumentResult> {
  if (!captainId) {
    throw new Error(
      "Captain ID is required.",
    );
  }

  if (!documentType) {
    throw new Error(
      "Document type is required.",
    );
  }

  if (!file) {
    throw new Error(
      "Please select a file.",
    );
  }

  // Maximum file size: 10 MB
  const maxSize =
    10 * 1024 * 1024;

  if (file.size > maxSize) {
    throw new Error(
      "File size must be less than 10 MB.",
    );
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
  ];

  if (
    !allowedTypes.includes(
      file.type,
    )
  ) {
    throw new Error(
      "Only JPG, PNG, WEBP and PDF files are allowed.",
    );
  }

  /*
   * Create a safe filename.
   *
   * Example:
   *
   * captains/
   *   CAP_abc123/
   *     documents/
   *       aadhaar.pdf
   */

  const extension =
    file.name
      .split(".")
      .pop()
      ?.toLowerCase() || "file";

  const safeDocumentType =
    documentType
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .toLowerCase();

  const storagePath =
    `captain-documents/${captainId}/documents/${safeDocumentType}.${extension}`;

  const storageReference =
    ref(
      storage,
      storagePath,
    );

  await uploadBytes(
    storageReference,
    file,
    {
      contentType:
        file.type,
      customMetadata: {
        captainId,
        documentType:
          safeDocumentType,
        originalFileName:
          file.name,
      },
    },
  );

  const downloadUrl =
    await getDownloadURL(
      storageReference,
    );

  return {
    storagePath,
    downloadUrl,
    fileName:
      file.name,
  };
}