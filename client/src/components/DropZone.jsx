import { useDropzone } from "react-dropzone";

export default function DropZone({ files, setFiles }) {
  const onDrop = (acceptedFiles) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "video/*": [],
    },
    multiple: true,
    onDrop,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition ${
        isDragActive
          ? "border-blue-500 bg-blue-900/20"
          : "border-gray-600 hover:border-blue-500"
      }`}
    >
      <input {...getInputProps()} />

      <h2 className="text-2xl font-bold">
        🎬 Drag & Drop Videos Here
      </h2>

      <p className="mt-3 text-gray-400">
        or click to browse
      </p>

      <p className="mt-5">
        Selected: <b>{files.length}</b> video(s)
      </p>
    </div>
  );
}