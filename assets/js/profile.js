// Profile photo preview only. The selected file stays in this browser tab.
(function () {
  const photo = document.getElementById("profilePhoto");
  const preview = document.getElementById("photoPreview");
  const initials = document.getElementById("photoInitials");
  const removePhoto = document.getElementById("removePhoto");
  let photoUrl = null;

  photo.addEventListener("change", () => {
    const file = photo.files[0];
    if (!file) return;

    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = URL.createObjectURL(file);
    preview.src = photoUrl;
    preview.hidden = false;
    initials.hidden = true;
    removePhoto.disabled = false;
  });

  removePhoto.addEventListener("click", () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = null;
    photo.value = "";
    preview.hidden = true;
    preview.removeAttribute("src");
    initials.hidden = false;
    removePhoto.disabled = true;
  });
})();
