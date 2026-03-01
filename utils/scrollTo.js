export const scrollToSection = (id, callback = null) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
    if (callback) {
      callback();
    }
  }
};
