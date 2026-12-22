import axios from "axios";

export default async function uploadMediaToSupabase(file) {

  if (!file) {
    throw new Error("File not selected");
  }

  const token = localStorage.getItem("token");

  const formData = new FormData();

  formData.append("images", file);

  const response = await axios.post(
    `${import.meta.env.VITE_BACKEND_URL}/api/products/upload-images`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data.images[0];
}