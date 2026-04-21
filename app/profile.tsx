import { View, Text, Image } from "react-native";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const { darkMode } = useApp();

  const theme = {
    bg: darkMode ? "#121212" : "#ffffff",
    text: darkMode ? "#ffffff" : "#000000",
    card: darkMode ? "#1e1e1e" : "#f5f5f5",
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.bg,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Profile Picture */}
      <Image
        source={require("../assets/profile.jpg")}
        style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          marginBottom: 20,
        }}
      />

      {/* Name */}
      <Text style={{ color: theme.text, fontSize: 18 }}>
        Leonardo Jonathan Fernandez Namlay
      </Text>

      {/* NIM */}
      <Text style={{ color: theme.text, fontSize: 16 }}>
        00000058084
      </Text>
    </View>
  );
}