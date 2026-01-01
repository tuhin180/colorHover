const coloredBox = document.querySelector("#color-box");

coloredBox.addEventListener("mousemove", (e) => {
  let rectangleLocation = coloredBox.getBoundingClientRect();
  let insideRectangleVal = e.clientX - rectangleLocation.left;

  if (insideRectangleVal < rectangleLocation.width / 2) {
    let colorRed = Math.floor(
      gsap.utils.mapRange(
        0,
        rectangleLocation.width / 2,
        0,
        255,
        insideRectangleVal
      )
    );
    gsap.to(coloredBox, { backgroundColor: `rgb(${colorRed},0,0)` });
  } else {
    let colorBlue = Math.floor(
      gsap.utils.mapRange(
        rectangleLocation.width / 2,
        rectangleLocation.width,
        0,
        255,
        insideRectangleVal
      )
    );
    gsap.to(coloredBox, {
      backgroundColor: `rgb(0, 0, ${colorBlue})`,
    });
  }
});
coloredBox.addEventListener("mouseleave", (e) => {
  coloredBox.style.backgroundColor = "white";
  gsap.to(coloredBox, {
    backgroundColor: "white",
  });
});
