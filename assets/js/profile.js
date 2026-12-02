// Profile photo preview only. The selected file stays in this browser tab.
(function () {
  const photo = document.getElementById("profilePhoto");
  const preview = document.getElementById("photoPreview");
  const initials = document.getElementById("photoInitials");
  const removePhoto = document.getElementById("removePhoto");
  const error = document.getElementById("photoError");
  const maxSize = 2 * 1024 * 1024;
  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
  let photoUrl = null;
  let selectionId = 0;

  function resetPreview() {
    selectionId += 1;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = null;
    preview.hidden = true;
    preview.removeAttribute("src");
    initials.hidden = false;
    removePhoto.disabled = true;
    error.textContent = "";
    error.hidden = true;
    photo.removeAttribute("aria-invalid");
  }

  function rejectPhoto(message) {
    resetPreview();
    photo.value = "";
    error.textContent = message;
    error.hidden = false;
    photo.setAttribute("aria-invalid", "true");
    // The remove button also lets the user clear a photo error.
    removePhoto.disabled = false;
  }

  async function hasSupportedFormat(file) {
    // Check the actual file header, since a renamed file can have a misleading type.
    const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const header = String.fromCharCode(...bytes);
    return header.startsWith("\x89PNG\r\n\x1a\n") ||
      header.startsWith("\xff\xd8\xff") ||
      (header.startsWith("RIFF") && header.slice(8, 12) === "WEBP");
  }

  photo.addEventListener("change", async () => {
    const file = photo.files[0];
    resetPreview();
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      rejectPhoto("Choose a PNG, JPG, or WebP image.");
      return;
    }
    if (file.size > maxSize) {
      rejectPhoto("Choose an image that is 2 MB or smaller.");
      return;
    }

    removePhoto.disabled = false;
    const currentSelection = selectionId;
    let supported;
    try {
      supported = await hasSupportedFormat(file);
    } catch {
      if (currentSelection === selectionId) {
        rejectPhoto("This image could not be opened. Choose another image.");
      }
      return;
    }
    // Ignore a file read if the user changed or removed the selection meanwhile.
    if (currentSelection !== selectionId) return;
    if (!supported) {
      rejectPhoto("Choose a PNG, JPG, or WebP image.");
      return;
    }

    const selectedUrl = URL.createObjectURL(file);
    photoUrl = selectedUrl;

    // Check that the file loads as an image before showing its preview.
    const image = new Image();
    image.onload = () => {
      // Ignore a previous selection if the user replaced or removed it.
      if (photoUrl !== selectedUrl) return;
      preview.src = selectedUrl;
      preview.hidden = false;
      initials.hidden = true;
    };
    image.onerror = () => {
      if (photoUrl !== selectedUrl) return;
      rejectPhoto("This image could not be opened. Choose another image.");
    };
    image.src = selectedUrl;
  });

  removePhoto.addEventListener("click", () => {
    resetPreview();
    photo.value = "";
  });
})();
