// Handles clicks on the side navigation from the map views. Only the Data section has a page so far.
export function navigateSection(section) {
  if (section === 'data' && typeof window !== 'undefined') {
    window.location.assign('/data/grapes');
  }
}
