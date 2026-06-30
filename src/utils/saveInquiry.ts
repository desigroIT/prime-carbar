import { db } from "@/config/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export type InquiryCategory =
  | "shore-excursions"
  | "day-excursions"
  | "round-tours"
  | "contact"
  | "airport-transfers"
  | "tours";

export type InquiryStatus = "new" | "pending" | "processing" | "completed";

export interface InquiryDocument {
  id?: string;
  category: InquiryCategory;
  formData: Record<string, string>;
  status: InquiryStatus;
  createdAt: any; // Firestore Timestamp
}

/**
 * Save an inquiry to the Firestore "inquiries" collection.
 * Called alongside email sending in all form handlers.
 */
export async function saveInquiry(
  category: InquiryCategory,
  formData: Record<string, string>
): Promise<void> {
  try {
    await addDoc(collection(db, "inquiries"), {
      category,
      formData,
      status: "new" as InquiryStatus,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Failed to save inquiry to Firestore:", error);
    // Don't throw — we don't want to break the form submission flow
  }
}
