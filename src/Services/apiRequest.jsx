// // apiService.js working code login page
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Platform } from 'react-native';
// // Base URL logic
// const BASE_URL =
//   Platform.OS === 'android'
//     ? 'http://10.0.2.2:5000/api' // Android Emulator
//     // ? 'https://erp.infygain.com/api' // Android Emulator
//     : 'http://localhost:5000/api'; // iOS Simulator

//     console.log("BASE_URL : ", BASE_URL);

// // Axios instance
// const api = axios.create({
//   // baseURL: BASE_URL,
//   baseURL: BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 10000, // 10 sec timeout
// });


// export const axiosInstance = async (
//   method,
//   endpoint,
//   payload,
//   filesDownload = false
// ) => {
//   const token = await AsyncStorage.getItem("user");
//   const companyId = await AsyncStorage.getItem("companyId");
 
//   try {
//     const res = await axios({
//       method,
//       url: endpoint,
//       data: payload,
//       headers: {
//         authorization: `Bearer ${token}`,
//         "x-company-id": `${companyId}`,
//       },
//       ...(filesDownload && { responseType: "blob" }),
//     });


//     if (res.headers["x-auth-token"]) {
//       AsyncStorage.setItem("user", res.headers["x-auth-token"]);
//     }
//  return res;
//   } catch (error) {
//     if (error.response?.status === 401) {
//       AsyncStorage.removeItem("user");
//       if (window.location.pathname !== "/") window.location.href = "/";
//     }
//     return error;
//   }
// };


// // GET all data
// export const getData = async (modelName, responseType) => {
//   return axiosInstance(
//     "get",
//     `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}`,
//     // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}`,
//     null,
//     responseType
//   );
// };

// // GET one data by ID
// export const getOneData = async (modelName, id, responseType) => {
//   return  axiosInstance(
//     'get',
//     `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}/${id}`,
//     // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}/${id}`,
//     null,
//     responseType
//   );
// };

// // POST new data
// export const postData = async (modelName, payload, responseType) => {
//   return  axiosInstance(
//     'post',
//     `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}`,
//     // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}`,
//     payload,
//     responseType
//   );
// };

// // PUT update one data by ID
// export const postOneData = async (modelName, payload, id, responseType) => {
//   return  axiosInstance(
//     'put',
//     `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}/${id}`,
//     // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}/${id}`,
//     payload,
//     responseType
//   );
// };

// // DELETE one data by ID
// export const deleteData = async (modelName, id, responseType) => {
//   return await axiosInstance(
//     'delete',
//     `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}/${id}`,
//     // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}/${id}`,
//     null,
//     responseType
//   );
// };

// export default api;












// apiService.js  changed by code
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
// Base URL logic
const BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000/api' // Android Emulator
    // ? 'https://erp.infygain.com/api' // Android Emulator
    : 'http://localhost:5000/api'; // iOS Simulator

    console.log("BASE_URL : ", BASE_URL);

// Axios instance
const api = axios.create({
  // baseURL: BASE_URL,
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 sec timeout
});


export const axiosInstance = async (
  method,
  endpoint,
  payload,
  filesDownload = false
) => {
  const token = await AsyncStorage.getItem("user");
  const companyId = await AsyncStorage.getItem("companyId");
 
  try {
    const res = await axios({
      method,
      url: endpoint,
      data: payload,
      headers: {
        authorization: `Bearer ${token}`,
        "x-company-id": `${companyId}`,
      },
      ...(filesDownload && { responseType: "blob" }),
    });


    if (res.headers["x-auth-token"]) {
      AsyncStorage.setItem("user", res.headers["x-auth-token"]);
    }
 return res;
  } catch (error) {
    if (error.response?.status === 401) {
      AsyncStorage.removeItem("user");
      if (window.location.pathname !== "/") window.location.href = "/";
    }
    return error;
  }
};


// GET all data
export const getData = async (modelName, responseType) => {
  return axiosInstance(
    "get",
    `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}`,
    // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}`,
    null,
    responseType
  );
};

// GET one data by ID
export const getOneData = async (modelName, id, responseType) => {
  return  axiosInstance(
    'get',
    `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}/${id}`,
    // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}/${id}`,
    null,
    responseType
  );
};

// POST new data
export const postData = async (modelName, payload, responseType) => {
  return  axiosInstance(
    'post',
    `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}`,
    // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}`,
    payload,
    responseType
  );
};

// PUT update one data by ID
export const postOneData = async (modelName, payload, id, responseType) => {
  return  axiosInstance(
    'put',
    `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}/${id}`,
    // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}/${id}`,
    payload,
    responseType
  );
};

// DELETE one data by ID
export const deleteData = async (modelName, id, responseType) => {
  return await axiosInstance(
    'delete',
    `${process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:5000/api'}/${modelName}/${id}`,
    // `${process.env.EXPO_PUBLIC_API_URL || 'https://erp.infygain.com/api'}/${modelName}/${id}`,
    null,
    responseType
  );
};

export default api;