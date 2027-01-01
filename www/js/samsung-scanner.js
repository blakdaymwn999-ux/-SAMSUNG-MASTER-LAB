window.SamsungScanner = {
  supported: {
    A: ['05','06','14','15'],
    M: ['05','06','14','15'],
    F: ['05','06','14','15']
  },
  identify(model) {
    if (!model) return null;
    const value = model.trim().toUpperCase();
    const match = value.match(/^SM-([AMF])(\d{2})\d*[A-Z]*$/);
    if (!match) return null;
    const series = match[1];
    const number = match[2];
    if (!this.supported[series].includes(number)) return null;
    return {
      brand: 'Samsung',
      series,
      model: value,
      supported: true
    };
  }
};
