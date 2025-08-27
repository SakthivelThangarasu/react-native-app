// // LoginScreen.jsx  This is working code login page
// import React, { useEffect, useState } from 'react';
// import {
//   Alert,
//   Image,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView
// } from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { colors } from '../Constants/colors';
// import { formHandler } from '../Services/formHandler';
// import useFetchData from '../Services/useFetchData';

// const LoginScreen = () => {
//   const navigation = useNavigation();

//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [secureText, setSecureText] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   // validate form
//   const validateForm = () => {
//     const newErrors = {};
//     if (!username.trim()) newErrors.username = 'Username is required';
//     if (!password) newErrors.password = 'Password is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // handle submit (login / reset password)
//   // const handleSubmit = async () => {
//   //   if (!validateForm()) return;

//   //   try {
//   //     setIsLoading(true);

//   //     await formHandler(
//   //       'user/login',
//   //       { username, password },
//   //       null,
//   //       'POST',
//   //       async (error, res) => {
//   //         if (!error) {
//   //           // store token
//   //           await AsyncStorage.setItem('user', res.token);

//   //           // navigate depending on user type
//   //           if (res?.type === 'Admin') {
//   //             navigation.navigate('TaskOverViewScreen');
//   //           } 
//   //           // else {
//   //           //   navigation.navigate('TaskOverViewScreen');
//   //           // }

//   //           Alert.alert('Success', 'Login successful!');
//   //         } else {
//   //           console.error('Login error:', error);
//   //           Alert.alert(
//   //             'Login Failed',
//   //             error?.response?.data?.message || 'Invalid credentials'
//   //           );
//   //         }
//   //       }
//   //     );
//   //   } catch (error) {
//   //     console.error('Unexpected error in login:', error);
//   //     Alert.alert('Error', 'Something went wrong.');
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   // // check if user already logged in
//   // useEffect(() => {
//   //   const checkUser = async () => {
//   //     const token = await AsyncStorage.getItem('user');
//   //     console.log('token created:', token);
      
//   //     if (token) {
//   //       try {
//   //         const response = await formHandler('user/getcurrentuser', {}, 'GET');
//   //         if (response?.type === 'Admin') {
//   //           navigation.navigate('TaskOverViewScreen');
//   //         } 
//   //         // else {
//   //         //   navigation.navigate('TaskOverViewScreen');
//   //         // }
//   //       } catch (err) {
//   //         if (err?.response?.status === 401) {
//   //           await AsyncStorage.removeItem('user');
//   //         }
//   //       }
//   //     }
//   //   };
//   //   checkUser();
//   // }, [ navigation ]);


//   // handle login
//   const handleSubmit = async () => {
//     if (!validateForm()) return;

//     try {
//       setIsLoading(true);

//       await formHandler(
//         'user/login',
//         { username, password },
//         null,
//         'POST',
//         async (error, res) => {
//           if (!error) {
//             // store token
//             await AsyncStorage.setItem('user', res.token);

//             // navigate (remove login from history)
//             if (res?.type === 'Admin') {
//               navigation.reset({
//                 index: 0,
//                 routes: [{ name: 'TaskOverViewScreen' }],
//               });
//             }

//             Alert.alert('Success', 'Login successful!');
//           } else {
//             console.error('Login error:', error);
//             Alert.alert(
//               'Login Failed',
//               error?.response?.data?.message || 'Invalid credentials'
//             );
//           }
//         }
//       );
//     } catch (error) {
//       console.error('Unexpected error in login:', error);
//       Alert.alert('Error', 'Something went wrong.');
//     } finally {
//       setIsLoading(false);
//     }

//     // auto-login if token exists
//     useEffect(() => {
//       const checkUser = async () => {
//         const token = await AsyncStorage.getItem('user');
//         console.log('token created:', token);

//         if (token) {
//           try {
//             const response = await formHandler('user/getcurrentuser', {}, 'GET');
//             if (response?.type === 'Admin') {
//               navigation.reset({
//                 index: 0,
//                 routes: [{ name: 'TaskOverViewScreen' }],
//               });
//             }
//           } catch (err) {
//             if (err?.response?.status === 401) {
//               await AsyncStorage.removeItem('user');
//             }
//           }
//         }
//       };
//       checkUser();
//     }, [navigation]);

//   };


   
 
  

//   // fetch companies.json and set companyId
//   const { data: companiesData } = useFetchData('static/companies.json');
//   useEffect(() => {
//     if (companiesData?.[0]?.dbName) {
//       AsyncStorage.setItem('companyId', companiesData[0].dbName);
//     }
//   }, [companiesData]);

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={styles.container}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         keyboardShouldPersistTaps="handled"
//       >
//         <StatusBar backgroundColor={colors.secondary} barStyle="light-content" />

//         <View style={styles.imageContainer}>
//           <Image
//             source={require('../assets/images/Login-img/groworkz-logo.png')}
//             style={styles.img1}
//           />
//           <Image
//             source={require('../assets/images/Login-img/groworkz-name.png')}
//             style={styles.img2}
//           />
//           {/* <Text style={styles.welcomeText}>Welcome</Text> */}
//         </View>

//         <Text style={styles.label}>User Name</Text>
//         <TextInput
//           style={[styles.input, errors.username && styles.errorInput]}
//           placeholder="Enter your username"
//           placeholderTextColor="#888"
//           value={username}
//           onChangeText={setUsername}
//           autoCapitalize="none"
//           editable={!isLoading}
//         />
//         {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

//         <Text style={styles.label}>Password</Text>
//         <View style={[styles.passwordContainer, errors.password && styles.errorInput]}>
//           <TextInput
//             style={styles.inputPassword}
//             placeholder="Enter your password"
//             placeholderTextColor="#888"
//             secureTextEntry={secureText}
//             value={password}
//             onChangeText={setPassword}
//             editable={!isLoading}
//           />
//           <TouchableOpacity
//             style={styles.eyeIcon}
//             onPress={() => setSecureText(!secureText)}
//             disabled={isLoading}
//           >
//             <Feather
//               name={secureText ? 'eye-off' : 'eye'}
//               size={20}
//               color={isLoading ? '#ccc' : 'gray'}
//             />
//           </TouchableOpacity>
//         </View>
//         {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

//         <TouchableOpacity
//           style={[styles.loginBtn, isLoading && styles.disabledBtn]}
//           onPress={handleSubmit}
//           disabled={isLoading}
//         >
//           {isLoading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.loginText}>Login</Text>
//           )}
//         </TouchableOpacity>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff' },
//   scrollContainer: { padding: 15, flexGrow: 1, justifyContent: 'center' },
//   imageContainer: { justifyContent: 'center', alignItems: 'center' },
//   img1: { width: 120, height: 120, resizeMode: 'contain' },
//   img2: { width: 200, height: 100, resizeMode: 'contain', marginVertical: 10 },
//   // welcomeText: { fontWeight: '700', fontSize: 30, marginVertical: 5, color: '#333' },
//   label: { fontSize: 16, marginBottom: 8, fontWeight: '600', color: '#222' },
//   input: {
//     color: 'black',
//     fontSize: 16,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     paddingHorizontal: 10,
//     paddingVertical: 15,
//     borderRadius: 8,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//   },
//   inputPassword: { 
//     flex: 1,
//     color:'black', 
//     paddingHorizontal: 10, 
//     paddingVertical: 15, 
//     fontSize: 15,
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingRight: 10,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//   },
//   eyeIcon: { padding: 4 },
//   loginBtn: {
//     backgroundColor: colors.purpleRed,
//     paddingVertical: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   disabledBtn: { opacity: 0.7 },
//   loginText: { color: '#fff', fontSize: 16, fontWeight: '600' },
//   errorText: { color: '#ff4444', fontSize: 14, marginBottom: 12 },
//   errorInput: { borderColor: '#ff4444' },
// });















// LoginScreen.jsx  This is working code login page
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../Constants/colors';
import { formHandler } from '../Services/formHandler';
import useFetchData from '../Services/useFetchData';

const LoginScreen = () => {
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // validate form
  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  // handle login
  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setIsLoading(true);

      await formHandler(
        'user/login',
        { username, password },
        null,
        'POST',
        async (error, res) => {
          if (!error) {
            // store token
            await AsyncStorage.setItem('user', res.token);

            // navigate (remove login from history)
            if (res?.type === 'Admin') {
              navigation.reset({
                index: 0,
                routes: [{ name: 'TaskOverViewScreen' }],
              });
            }

            Alert.alert('Success', 'Login successful!');
          } else {
            console.error('Login error:', error);
            Alert.alert(
              'Login Failed',
              error?.response?.data?.message || 'Invalid credentials'
            );
          }
        }
      );
    } catch (error) {
      console.error('Unexpected error in login:', error);
      Alert.alert('Error', 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }

    // auto-login if token exists
    useEffect(() => {
      const checkUser = async () => {
        const token = await AsyncStorage.getItem('user');
        console.log('token created:', token);

        if (token) {
          try {
            const response = await formHandler('user/getcurrentuser', {}, 'GET');
            if (response?.type === 'Admin') {
              navigation.reset({
                index: 0,
                routes: [{ name: 'TaskOverViewScreen' }],
              });
            }
          } catch (err) {
            if (err?.response?.status === 401) {
              await AsyncStorage.removeItem('user');
            }
          }
        }
      };
      checkUser();
    }, [navigation]);

  };
 

  // fetch companies.json and set companyId
  const { data: companiesData } = useFetchData('static/companies.json');
  useEffect(() => {
    if (companiesData?.[0]?.dbName) {
      AsyncStorage.setItem('companyId', companiesData[0].dbName);
    }
  }, [companiesData]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <StatusBar backgroundColor={colors.secondary} barStyle="light-content" />

        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images/Login-img/groworkz-logo.png')}
            style={styles.img1}
          />
          <Image
            source={require('../assets/images/Login-img/groworkz-name.png')}
            style={styles.img2}
          />
          {/* <Text style={styles.welcomeText}>Welcome</Text> */}
        </View>

        <Text style={styles.label}>User Name</Text>
        <TextInput
          style={[styles.input, errors.username && styles.errorInput]}
          placeholder="Enter your username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          editable={!isLoading}
        />
        {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

        <Text style={styles.label}>Password</Text>
        <View style={[styles.passwordContainer, errors.password && styles.errorInput]}>
          <TextInput
            style={styles.inputPassword}
            placeholder="Enter your password"
            placeholderTextColor="#888"
            secureTextEntry={secureText}
            value={password}
            onChangeText={setPassword}
            editable={!isLoading}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setSecureText(!secureText)}
            disabled={isLoading}
          >
            <Feather
              name={secureText ? 'eye-off' : 'eye'}
              size={20}
              color={isLoading ? '#ccc' : 'gray'}
            />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        <TouchableOpacity
          style={[styles.loginBtn, isLoading && styles.disabledBtn]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginText}>Login</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { padding: 15, flexGrow: 1, justifyContent: 'center' },
  imageContainer: { justifyContent: 'center', alignItems: 'center' },
  img1: { width: 120, height: 120, resizeMode: 'contain' },
  img2: { width: 200, height: 100, resizeMode: 'contain', marginVertical: 10 },
  // welcomeText: { fontWeight: '700', fontSize: 30, marginVertical: 5, color: '#333' },
  label: { fontSize: 16, marginBottom: 8, fontWeight: '600', color: '#222' },
  input: {
    color: 'black',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  inputPassword: { 
    flex: 1,
    color:'black', 
    paddingHorizontal: 10, 
    paddingVertical: 15, 
    fontSize: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingRight: 10,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  eyeIcon: { padding: 4 },
  loginBtn: {
    backgroundColor: colors.purpleRed,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  disabledBtn: { opacity: 0.7 },
  loginText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  errorText: { color: '#ff4444', fontSize: 14, marginBottom: 12 },
  errorInput: { borderColor: '#ff4444' },
});
