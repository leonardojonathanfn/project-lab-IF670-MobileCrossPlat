import { View, Text, Image, FlatList, TouchableOpacity } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";

export default function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
    darkMode,
  } = useApp();

  const theme = {
    bg: darkMode ? "#121212" : "#f2f2f2",
    text: darkMode ? "#ffffff" : "#000000",
    card: darkMode ? "#1f1f1f" : "#ffffff",
    border: darkMode ? "#2c2c2c" : "#e0e0e0",
  };

  const renderRightActions = (item: any) => (
    <TouchableOpacity
      onPress={() => removeFromWishlist(item.id)}
      style={{
        justifyContent: "center",
        alignItems: "center",
        width: 80,
        backgroundColor: "red",
        borderRadius: 10,
        marginVertical: 5,
      }}
    >
      <Ionicons name="trash" size={22} color="white" />
      <Text style={{ color: "white", fontSize: 12 }}>Delete</Text>
    </TouchableOpacity>
  );

  const renderLeftActions = (item: any) => (
    <TouchableOpacity
      onPress={() => {
        addToCart(item);
        removeFromWishlist(item.id);
      }}
      style={{
        justifyContent: "center",
        alignItems: "center",
        width: 80,
        backgroundColor: "green",
        borderRadius: 10,
        marginVertical: 5,
      }}
    >
      <Ionicons name="cart" size={22} color="white" />
      <Text style={{ color: "white", fontSize: 12 }}>Cart</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      {wishlist.length === 0 ? (
        <Text style={{ color: theme.text, textAlign: "center", marginTop: 20 }}>
          Wishlist is empty
        </Text>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <Swipeable
              renderRightActions={() => renderRightActions(item)}
              renderLeftActions={() => renderLeftActions(item)}
            >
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
                {/* Image Container */}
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
                    justifyContent: "center",
                  }}
                >
                  <Text
                    numberOfLines={2}
                    ellipsizeMode="tail"
                    style={{ color: theme.text, fontSize: 14 }}
                  >
                    {item.name}
                  </Text>

                  <Text style={{ color: theme.text, marginTop: 4 }}>
                    Rp {item.price}
                  </Text>
                </View>
              </View>
            </Swipeable>
          )}
        />
      )}
    </View>
  );
}