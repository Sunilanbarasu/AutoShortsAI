async function uploadVideo() {

    const file = document.getElementById("video").files[0];

    if (!file) {

        alert("Choose a video");

        return;

    }

    const form = new FormData();

    form.append("video", file);

    const res = await fetch("/api/upload", {

        method: "POST",

        body: form

    });

    const data = await res.json();

    alert(data.message || "Upload Successful");

    console.log(data);

}