export default function VideoPreview({ files }) {
  if (files.length === 0) return null;

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4">
        Selected Videos
      </h2>

      <div className="space-y-3">
        {files.map((file, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-lg p-4 flex justify-between"
          >
            <span>{file.name}</span>

            <span>
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
