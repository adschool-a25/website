const scrollToFacilities = () => {
  const element = document.getElementById('facilities');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
export default scrollToFacilities;