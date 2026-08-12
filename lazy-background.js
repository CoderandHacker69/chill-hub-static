(function () {
	const videoPath = "/media/chill-bg.webm";
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const saveData = navigator.connection && navigator.connection.saveData;
	const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4;
	const smallCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;

	function shouldSkipVideo() {
		return reducedMotion || saveData || (lowMemory && smallCpu);
	}

	function loadBackground() {
		if (shouldSkipVideo()) {
			document.documentElement.classList.add("static-bg");
			return;
		}

		const video = document.createElement("video");
		video.autoplay = true;
		video.loop = true;
		video.muted = true;
		video.playsInline = true;
		video.poster = "";
		video.src = videoPath;
		video.style.cssText =
			"position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none;filter:blur(1.5px) saturate(1.15);";

		video.addEventListener("canplay", function () {
			document.body.style.setProperty("background", "transparent", "important");
			video.play();
		});

		video.addEventListener("error", function () {
			document.documentElement.classList.add("static-bg");
		});

		document.body.insertBefore(video, document.body.firstChild);
	}

	if ("requestIdleCallback" in window) {
		requestIdleCallback(loadBackground, { timeout: 1800 });
	} else {
		window.addEventListener("load", function () {
			setTimeout(loadBackground, 700);
		});
	}
})();
