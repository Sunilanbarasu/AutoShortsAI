import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { uploadToYoutube } from "../services/youtubeService";

export default function AIMetadataCard({ video }) {

    const [metadata, setMetadata] = useState(video.metadata);

    const [publishing, setPublishing] = useState(false);
    const [scheduling, setScheduling] = useState(false);

    const [scheduleDate, setScheduleDate] = useState("");
    const [scheduleTime, setScheduleTime] = useState("");
    const [privacy, setPrivacy] = useState("public");

    const handleChange = (field, value) => {

        setMetadata((prev) => ({
            ...prev,
            [field]: value
        }));

    };

    const handleYoutubeUpload = async () => {

        try {

            setPublishing(true);

            const result = await uploadToYoutube(
                video.filename,
                metadata
            );

            toast.success("Video uploaded successfully!");

            if (result.url) {
                window.open(result.url, "_blank");
            }

        } catch (err) {

            console.error(err);
            toast.error("YouTube upload failed.");

        } finally {

            setPublishing(false);

        }

    };

    const handleScheduleUpload = async () => {

        if (!scheduleDate || !scheduleTime) {
            toast.error("Please select date and time");
            return;
        }

        try {

            setScheduling(true);

            const scheduledAt =
                `${scheduleDate}T${scheduleTime}:00`;

            await axios.post(
                "http://localhost:5000/api/schedule",
                {
                    filename: video.filename,
                    metadata,
                    scheduledAt,
                    privacy
                }
            );

            toast.success("Upload Scheduled Successfully!");

        } catch (err) {

            console.error(err);

            toast.error("Scheduling Failed");

        } finally {

            setScheduling(false);

        }

    };

    return (

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">

            <h2 className="text-2xl font-bold mb-6">
                🎬 {video.originalName}
            </h2>

            <div className="space-y-5">

                {/* Title */}

                <div>

                    <label className="block mb-2 font-semibold">
                        Title
                    </label>

                    <input
                        value={metadata.title}
                        onChange={(e)=>
                            handleChange("title",e.target.value)
                        }
                        className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
                    />

                </div>

                {/* Description */}

                <div>

                    <label className="block mb-2 font-semibold">
                        Description
                    </label>

                    <textarea
                        rows={5}
                        value={metadata.description}
                        onChange={(e)=>
                            handleChange("description",e.target.value)
                        }
                        className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
                    />

                </div>

                {/* Hashtags */}

                <div>

                    <label className="block mb-2 font-semibold">
                        Hashtags
                    </label>

                    <textarea
                        rows={3}
                        value={metadata.hashtags}
                        onChange={(e)=>
                            handleChange("hashtags",e.target.value)
                        }
                        className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
                    />

                </div>

                {/* Category + Thumbnail */}

                <div className="grid grid-cols-2 gap-5">

                    <div>

                        <label className="block mb-2 font-semibold">
                            Category
                        </label>

                        <input
                            value={metadata.category}
                            onChange={(e)=>
                                handleChange("category",e.target.value)
                            }
                            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
                        />

                    </div>

                    <div>

                        <label className="block mb-2 font-semibold">
                            Thumbnail Text
                        </label>

                        <input
                            value={metadata.thumbnailText}
                            onChange={(e)=>
                                handleChange("thumbnailText",e.target.value)
                            }
                            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3"
                        />

                    </div>

                </div>

                {/* Frames */}

                <div>

                    <h3 className="text-lg font-bold mb-3">
                        Extracted Frames
                    </h3>

                    <div className="grid grid-cols-4 gap-3">

                        {video.frames.map((frame,index)=>(

                            <img
                                key={index}
                                src={`http://localhost:5000${frame}`}
                                alt=""
                                className="rounded-lg border border-slate-600"
                            />

                        ))}

                    </div>

                </div>

                {/* Scheduler */}

                <div className="border-t border-slate-700 pt-6">

                    <h3 className="text-xl font-bold mb-5">
                        📅 Schedule Upload
                    </h3>

                    <div className="grid grid-cols-3 gap-4">

                        <div>

                            <label>Date</label>

                            <input
                                type="date"
                                value={scheduleDate}
                                onChange={(e)=>setScheduleDate(e.target.value)}
                                className="w-full bg-slate-900 rounded-lg p-3"
                            />

                        </div>

                        <div>

                            <label>Time</label>

                            <input
                                type="time"
                                value={scheduleTime}
                                onChange={(e)=>setScheduleTime(e.target.value)}
                                className="w-full bg-slate-900 rounded-lg p-3"
                            />

                        </div>

                        <div>

                            <label>Privacy</label>

                            <select
                                value={privacy}
                                onChange={(e)=>setPrivacy(e.target.value)}
                                className="w-full bg-slate-900 rounded-lg p-3"
                            >

                                <option value="public">
                                    Public
                                </option>

                                <option value="private">
                                    Private
                                </option>

                                <option value="unlisted">
                                    Unlisted
                                </option>

                            </select>

                        </div>

                    </div>

                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-8">

                    <button
                        onClick={handleScheduleUpload}
                        disabled={scheduling}
                        className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold"
                    >
                        {
                            scheduling
                            ? "Scheduling..."
                            : "📅 Schedule Upload"
                        }
                    </button>

                    <button
                        onClick={handleYoutubeUpload}
                        disabled={publishing}
                        className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold"
                    >
                        {
                            publishing
                            ? "Uploading..."
                            : "📤 Upload Now"
                        }
                    </button>

                </div>

            </div>

        </div>

    );

}