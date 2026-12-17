
const delay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const simulateFailure = () => {
  if (Math.random() < 0.2) {
    throw new Error('Something went wrong. Please try again.');
  }
};

export const dataService = {
  async getData(key, fallback = []) {
    await delay();

    try {
      simulateFailure();

      const savedData = localStorage.getItem(key);
      return savedData ? JSON.parse(savedData) : fallback;
    } catch (error) {
      throw new Error(error.message || `Failed to load ${key}`);
    }
  },

  async saveData(key, data) {
    await delay();

    try {
      simulateFailure();

      localStorage.setItem(key, JSON.stringify(data));
      return data;
    } catch (error) {
      throw new Error(error.message || `Failed to save ${key}`);
    }
  },
};
