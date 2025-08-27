// // services/authService.js
// import api from './apiRequest'; // use your interceptor axios instance
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export const AuthService = {
//   login: async (username, password) => {
//     try {
//       const response = await api.post('/login', { username, password });
//       // Save token manually if your backend returns it in response.data
//       if (response.data?.token) {
//         await AsyncStorage.setItem('user', response.data.token);
//       }
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   },

//   logout: async () => {
//     await AsyncStorage.removeItem('user');
//     await AsyncStorage.removeItem('x-company-id');
//   },
// };






// services/authService.js
import { getData } from './apiRequest';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './apiRequest';
import { storeCredentials } from '../utils/Storage';

export const AuthService = {
  login: async (username, password) => {
    const response = await api.post('/login', { username, password });

    const { token } = response.data;
        if (!token) throw new Error("No token received from server");

    // 🔥 Fetch companyId after login
    const companies = await getData('static/companies.json');
    const companyId = companies?.data?.[0]?.dbName || null; // pick first company

    await storeCredentials(token, companyId);

    return { token, companyId };
  },
};
