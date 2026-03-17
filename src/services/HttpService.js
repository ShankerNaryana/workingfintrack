const wait = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

const HttpService = {
  async get(payload) {
    await wait();
    return payload;
  },
  async post(payload) {
    await wait();
    return payload;
  },
  async put(payload) {
    await wait();
    return payload;
  }
};

export default HttpService;
