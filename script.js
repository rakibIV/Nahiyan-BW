// Play only one video at a time.
      var videos = document.querySelectorAll("video");
      videos.forEach(function (v) {
        v.addEventListener("play", function () {
          videos.forEach(function (other) { if (other !== v) other.pause(); });
        });
      });
