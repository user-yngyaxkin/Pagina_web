function openVideo(type) {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("modalVideo");
    const source = document.getElementById("videoSource");

    if (type === "video1") {
        source.src = "videos/video1.mp4";
    } else if (type === "video2") {
        source.src = "videos/video2.mp4";
    }

    video.load();     // carga el nuevo video
    modal.style.display = "block";
}

function closeVideo() {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("modalVideo");

    video.pause();
    modal.style.display = "none";
}

document.body.classList.add('no-scroll');

document.body.classList.remove('no-scroll');

