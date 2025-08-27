// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeCredentials = async (token, companyId) => {
  try {
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('companyId', companyId);
    console.log('Stored credentials:', { token, companyId });
  } catch (error) {
    console.error('Error storing credentials:', error);
  }
};


export const getCredentials = async () => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    const companyId = await AsyncStorage.getItem('companyId');
    return { token, companyId };
  } catch (error) {
    console.error('Error retrieving credentials:', error);
    return { token: null, companyId: null };
  }
};

// export const clearCredentials = async () => {
//   try {
//     await AsyncStorage.removeItem('userToken');
//     await AsyncStorage.removeItem('companyId');
//     console.log('Cleared credentials');
//   } catch (error) {
//     console.error('Error clearing credentials:', error);
//     throw new Error('Failed to clear credentials');
//   }
// };


export const clearCredentials = async () => {
  await AsyncStorage.multiRemove(['userToken', 'companyId']);
  console.log('🧹 Cleared credentials');
};
