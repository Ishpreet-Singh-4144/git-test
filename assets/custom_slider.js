// Select the banner container
let desktopBannerBox = document.querySelector('.desktop_banners');

// Get the total number of banner images
let listImagesNumber = document.querySelectorAll('.d_banner').length;

// Calculate the width of a single image for scrolling
let singleScreenSize = desktopBannerBox.scrollWidth / listImagesNumber;

// Set the timer interval for the automatic slider
let timer = 5000;
let slider_img = 0; // Current image index
let position = 1;   // Controls the sliding direction (1 for forward, 2 for backward)

function back() {
  // Move to the previous image
  slider_img--;

  // Reset position to forward if the first image is reached
  if (slider_img == 0) { 
    position = 1;
  }
  // Scroll to the previous image smoothly
  desktopBannerBox.scrollTo({
    left: slider_img * singleScreenSize,
    behavior: 'smooth'
  });

  resetTimer(); // Reset the interval timer
}

function next() {
  // Move to the next image
  slider_img++;

  // Change direction if the last image is reached
  if (slider_img >= (listImagesNumber - 1)) {
    position = 2;
  }
  // Scroll to the next image smoothly
  desktopBannerBox.scrollTo({
    left: slider_img * singleScreenSize,
    behavior: 'smooth'
  });

  resetTimer(); // Reset the interval timer
}

function slider() {
  // Call next or back based on the current position
  if (position == 1) {
    next();
  } else {
    back();
  }
}

function resetTimer() {
  // Clear the previous interval and restart it
  clearInterval(interval);
  interval = setInterval(slider, timer);
}

// Start the slider with the defined timer interval
interval = setInterval(slider, timer);
