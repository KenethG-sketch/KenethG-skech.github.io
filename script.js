function showImage() {
	var img = document.getElementById("gfImage");

	if (img.style.display === "none" || img.style.display === "") {
		img.style.display = "block";
	} else {
		img.style.display = "none";
	}
}