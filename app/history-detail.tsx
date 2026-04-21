import { View, Text, FlatList, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useApp } from "../context/AppContext";

export default function HistoryDetail() {
  const { data } = useLocalSearchParams();
  const { darkMode } = useApp();

  const transaction = JSON.parse(data as string);

  const theme = {
    bg: darkMode ? "#121212" : "#f2f2f2",
    text: darkMode ? "#ffffff" : "#000000",
    card: darkMode ? "#1f1f1f" : "#ffffff",
    border: darkMode ? "#2c2c2c" : "#e0e0e0",
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      
      {/* Header */}
      <View style={{ padding: 15 }}>
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Transaction ID
        </Text>

        <Text style={{ color: theme.text, marginTop: 4 }}>
          {transaction.id}
        </Text>
      </View>

      {/* Items */}
      <FlatList
        data={transaction.items}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              marginVertical: 5,
              backgroundColor: theme.card,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: theme.border,
              overflow: "hidden",
              elevation: 2,
            }}
          >
            {/* Image */}
            <View
              style={{
                width: 80,
                height: 80,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: "90%", height: "90%" }}
                resizeMode="contain"
              />
            </View>

            {/* Info */}
            <View
              style={{
                flex: 1,
                padding: 10,
                justifyContent: "space-between",
              }}
            >
              <Text
                numberOfLines={2}
                style={{ color: theme.text, fontSize: 14 }}
              >
                {item.name}
              </Text>

              <Text style={{ color: theme.text }}>
                Qty: {item.qty}
              </Text>

              <Text style={{ color: theme.text }}>
                Rp {item.price} × {item.qty}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Footer Total */}
      <View
        style={{
          padding: 15,
          borderTopWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.card,
        }}
      >
        <Text
          style={{
            color: theme.text,
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          Total: Rp {transaction.total}
        </Text>
      </View>
    </View>
  );
}