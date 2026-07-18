import api from "./api";

export const uploadVideos = async (files, onUploadProgress) => {
  const formData = new FormData();

  files.forEach(file => {
    formData.append("video", file);
  });

  return api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress,
  });
};