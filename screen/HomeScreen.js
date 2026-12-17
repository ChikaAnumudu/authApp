import { useContext } from "react";
import { Button, Text, View } from "react-native";
import { AuthContext } from "../Auth/AuthContext";

export default function HomeScreen() {
    const {signOut} = useContext(AuthContext)
    return (
        <View style={{ flex: 1, alignItems: "center", marginTop: 50 }}>
            <Text style={{ fontSize: 32, color: "blue" }}>Home Screens</Text>
            <Button 
                title="Sign Out!"
                onPress={() => signOut()}
            />
        </View>
    );
}