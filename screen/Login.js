import { useContext } from "react";
import { Button, Text, View } from "react-native";
import { AuthContext } from "../Auth/AuthContext";


export default function Login() {
    const authContext = useContext(AuthContext)
      return (
        <View style={{ flex: 1, alignItems: "center", marginTop: 50 }}>
          <Text style={{ fontSize: 25, color: "blue" }}>Please Log In !!</Text>
          <Button 
            title="Press To Log IN !" 
            onPress={() => authContext.signIn()} 
           />
        </View>
      );
}