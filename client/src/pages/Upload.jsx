import { useState } from "react";
import DropZone from "../components/DropZone";
import VideoPreview from "../components/VideoPreview";
import AIMetadataCard from "../components/AIMetadataCard";
import { uploadVideos } from "../services/uploadService";
import toast, { Toaster } from "react-hot-toast";

export default function Upload() {

    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const [uploadedVideos, setUploadedVideos] = useState([]);

    const handleUpload = async () => {

        if (files.length === 0) {
            toast.error("Please select at least one video.");
            return;
        }

        try {

            setUploading(true);
            setProgress(0);

            const response = await uploadVideos(files, (event) => {

                if (event.total) {
                    setProgress(
                        Math.round((event.loaded * 100) / event.total)
                    );
                }

            });

            console.log("Upload Response:");
            console.log(response.data);
            console.log("Videos:", response.data.videos);

            setUploadedVideos(response.data.videos);

            toast.success(response.data.message);

            setFiles([]);

            setProgress(100);

        } catch (err) {

            console.error(err);

            toast.error("Upload failed.");

        } finally {

            setUploading(false);

        }

    };

    return (

        <div className="max-w-6xl mx-auto p-6">

            <Toaster position="top-right" />

            <h1 className="text-3xl font-bold mb-6">
                Upload Videos
            </h1>

            <DropZone
                files={files}
                setFiles={setFiles}
            />

            <VideoPreview
                files={files}
            />

            {uploading && (

                <div className="mt-6">

                    <p className="mb-2 font-semibold">
                        Uploading... {progress}%
                    </p>

                    <div className="w-full bg-slate-700 rounded-full h-3">

                        <div
                            className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                            style={{
                                width: `${progress}%`
                            }}
                        />

                    </div>

                </div>

            )}

            <button
                onClick={handleUpload}
                disabled={uploading}
                className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold disabled:opacity-50"
            >
                {uploading ? "Uploading..." : "Upload Videos"}
            </button>

            {uploadedVideos.length > 0 && (

                <div className="mt-12">

                    <h2 className="text-3xl font-bold mb-8">
                        🤖 AI Generated Metadata
                    </h2>

                    {uploadedVideos.map((video) => (

                        <AIMetadataCard
                            key={video.id}
                            video={video}
                        />

                    ))}

                </div>

            )}

        </div>

    );

}