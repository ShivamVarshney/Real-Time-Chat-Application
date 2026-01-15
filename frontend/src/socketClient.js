let socketClient = null;

export const setSocketClient = (s) => {
  socketClient = s;
};

export const getSocketClient = () => socketClient;

export const clearSocketClient = () => {
  socketClient = null;
};

export default {
  setSocketClient,
  getSocketClient,
  clearSocketClient,
};
