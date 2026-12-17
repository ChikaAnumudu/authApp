import { ActivityIndicator, Text, View } from "react-native";

export default function Loading() {
    return (
        <View style={{ marginTop: 100, alignItems: "center" }}>
            <Text style={{ fontWeight: "bold", color: "black", fontSize: 25 }}>
                Loading App - Please Wait!!
            </Text>
            <View style={{ flex: 1, justifyContent: 'center', marginTop: 30}}>
                <ActivityIndicator size='large' color='#00ff00' />
            </View>
        </View>

    );
}