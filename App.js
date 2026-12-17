import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useReducer } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AuthReducer from './Auth/AuthReducer';
import { AuthDispatch } from './Auth/AuthState';
import AuthContextProvider from './Auth/AuthContext';
import { SignInContext, useIsSignedIn, useIsSignedOut } from './Auth/AuthHooks';
import Login from './screen/Login';
import HomeScreen from './screen/HomeScreen';
import Loading from './screen/Loading';

export default function App() {
  
  const RootStack = createNativeStackNavigator({
    screens : {
      Home : {
        if : useIsSignedIn, //Hooks
        screen : HomeScreen,
      },
      SignIn : {
        if : useIsSignedOut, //Hooks
        screen : Login,
      }
    }
  });


  const Navigation = createStaticNavigation(RootStack)

  const initialState = {
    isLoading: true,
    isSignout: false,
    userToken: null,
  };
  
  const [state, dispatch] = useReducer(AuthReducer, initialState);

  useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken;

      try {
        userToken = await SecureStore.getItemAsync("userToken");
      } catch (error) {}

      // Enable the Loading Screen to show By 2 seconds
      setTimeout(() => {
        // Navigating to different screen
        dispatch({ type: "RESTORE_TOKEN", token: userToken });
      }, 2000);
    };
    bootstrapAsync();
  }, []);

  if (state.isLoading) {
    return <Loading />;
  }

  const isSignedIn = state.userToken != null;


  return (
    <AuthDispatch.Provider value={{state,dispatch}}>
      <AuthContextProvider>
        <SignInContext.Provider value={isSignedIn}>
          <Navigation />
        </SignInContext.Provider>
      </AuthContextProvider>
    </AuthDispatch.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
