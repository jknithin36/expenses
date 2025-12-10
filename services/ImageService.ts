import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "@/constants";
import { ResponseType } from "@/types";
import axios from "axios";

const CLOUDINARY_API_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export const uploadFiletoCloudinary = async (
  file: { uri?: string } | string,
  folderName: string
): Promise<ResponseType> => {
  try {
    // If string, return directly
    if (typeof file === "string") {
      return { success: true, data: file };
    }

    // If user picked an image
    if (file && file.uri) {
      const formData = new FormData();

      formData.append("file", {
        uri: file.uri,
        name: file.uri.split("/").pop() || "file.jpg",
        type: "image/jpeg", // ok for now
      } as any);

      // FIXED: correct spelling
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

      formData.append("folder", folderName);

      const response = await axios.post(CLOUDINARY_API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return {
        success: true,
        data: response.data.secure_url,
      };
    }

    return { success: false, msg: "Invalid file" };
  } catch (e: any) {
    console.log("Cloudinary error:", e);
    return { success: false, msg: e.message };
  }
};

export const getProfileImage = (file: any) => {
  if (typeof file === "string") return file;
  if (file && typeof file === "object") return file.uri;

  return require("../assets/images/react-logo.png");
};
