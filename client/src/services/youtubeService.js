import axios from "axios";

const API = "http://localhost:5000/api/youtube";

export async function uploadToYoutube(filename, metadata) {

    const response = await axios.post(`${API}/upload`, {
        filename,
        metadata
    });

    return response.data;
}