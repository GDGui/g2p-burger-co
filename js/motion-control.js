export function setupMotionControl(button) {
  button.classList.add("g2p-motion-control");
  button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path class="motion-pause" d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3"/><path class="motion-play" d="M7 4l13 8-13 8Z" fill="currentColor"/></svg>';
}
