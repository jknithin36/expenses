import { firestore } from "@/config/firebase";
import { ResponseType, UserDataType } from "@/types";
import { doc, updateDoc } from "firebase/firestore";
import { uploadFiletoCloudinary } from "./ImageService";

export const updateUser = async (
  uid: string,
  updateData: UserDataType
): Promise<ResponseType> => {
  try {
    if (updateData.image && updateData?.image?.uri) {
      const imageUploadRes = await uploadFiletoCloudinary(
        updateData.image,
        "users"
      );

      if (!imageUploadRes.success) {
        return {
          success: false,
          msg: imageUploadRes.msg || "Failed to upload",
        };
      }
      updateData.image = imageUploadRes.data;
    }
    const userRef = doc(firestore, "users", uid);
    await updateDoc(userRef, updateData);

    return { success: true, msg: "Updated Successful" };
  } catch (e: any) {
    console.log("Error Updating User:", e);
    return { success: false, msg: e.msg };
  }
};
