import { View, Text, FlatList, TouchableOpacity, TextInput } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useApp } from "../context/AppContext";

export default function History() {
  const { history, darkMode } = useApp();
  const router = useRouter();
  const [search, setSearch] = useState("");

  const theme = {
    bg: darkMode ? "#121212" : "#f2f2f2",
    text: darkMode ? "#ffffff" : "#000000",
    card: darkMode ? "#1f1f1f" : "#ffffff",
    border: darkMode ? "#2c2c2c" : "#e0e0e0",
  };

  const filteredHistory = history.filter((item: { id: string }) =>
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      
      {/* Search Input */}
      <TextInput
        placeholder="Search by Transaction ID"
        placeholderTextColor={darkMode ? "#aaa" : "#666"}
        value={search}
        onChangeText={setSearch}
        style={{
          margin: 10,
          padding: 12,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.card,
          color: theme.text,
        }}
      />

      {filteredHistory.length === 0 ? (
        <Text style={{ color: theme.text, textAlign: "center", marginTop: 20 }}>
          No transactions found
        </Text>
      ) : (
        <FlatList
          data={filteredHistory}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: "/history-detail",
                  params: { data: JSON.stringify(item) },
                })
              }
              style={{
                padding: 15,
                marginVertical: 5,
                backgroundColor: theme.card,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: theme.border,
                elevation: 2,
              }}
            >
              {/* ID */}
              <Text
                style={{
                  color: theme.text,
                  fontWeight: "bold",
                  marginBottom: 4,
                }}
              >
                ID: {item.id}
              </Text>

              {/* Total */}
              <Text style={{ color: theme.text }}>
                Total: Rp {item.total}
              </Text>

              {/* Date */}
              <Text style={{ color: theme.text, fontSize: 12, marginTop: 4 }}>
                {item.date}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}