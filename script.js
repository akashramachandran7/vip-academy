document.addEventListener("DOMContentLoaded", () => {

    const dropArea = document.getElementById("drop-area");
    const fileInput = document.getElementById("fileInput");
    const browseBtn = document.getElementById("browseBtn");

    browseBtn.addEventListener("click", () => fileInput.click());

    dropArea.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropArea.classList.add("highlight");
    });

    dropArea.addEventListener("dragleave", () => {
        dropArea.classList.remove("highlight");
    });

    dropArea.addEventListener("drop", (e) => {
        e.preventDefault();
        dropArea.classList.remove("highlight");
        uploadFile(e.dataTransfer.files[0]);
    });

    fileInput.addEventListener("change", (e) => {
        uploadFile(e.target.files[0]);
    });
});


function uploadFile(file) {

    let formData = new FormData();
    formData.append("image", file);

    fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {

        if (data.success) {
            showPreview(data.url); 
        } else {
            alert("Upload failed: " + data.error);
        }
    })
    .catch(err => console.error("Upload Error:", err));
}

function showPreview(url) {
    const preview = document.getElementById("preview");

    let img = document.createElement("img");

    img.src = "http://127.0.0.1:5000" + url;

    img.style.width = "200px";
    img.style.height = "auto";
    img.style.margin = "10px";

    preview.appendChild(img);
}
