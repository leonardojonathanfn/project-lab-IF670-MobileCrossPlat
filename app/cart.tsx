import { View, Text, Image, FlatList, TouchableOpacity } from "react-native";
import { useApp } from "../context/AppContext";

export default function Cart() {
  const { cart, updateQuantity, checkout, darkMode } = useApp();

  const theme = {
    bg: darkMode ? "#121212" : "#f2f2f2",
    text: darkMode ? "#ffffff" : "#000000",
    card: darkMode ? "#1f1f1f" : "#ffffff",
    border: darkMode ? "#2c2c2c" : "#e0e0e0",
  };

  const totalPrice = cart.reduce(
    (sum: number, item: any) => sum + item.price * item.qty,
    0
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      
      {cart.length === 0 ? (
        <Text style={{ color: theme.text, textAlign: "center", marginTop: 20 }}>
          Cart is empty
        </Text>
      ) : (
        <>
          <FlatList
            data={cart}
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
                    Rp {item.price}
                  </Text>

                  <Text style={{ color: theme.text }}>
                    Subtotal: Rp {item.price * item.qty}
                  </Text>
                </View>

                {/* Quantity Controls */}
                <View
                  style={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingVertical: 10,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, 1)}
                    style={{
                      backgroundColor: "green",
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 5,
                    }}
                  >
                    <Text style={{ color: "white" }}>+</Text>
                  </TouchableOpacity>

                  <Text style={{ color: theme.text }}>
                    {item.qty}
                  </Text>

                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, -1)}
                    style={{
                      backgroundColor: "red",
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 5,
                    }}
                  >
                    <Text style={{ color: "white" }}>-</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

          {/* Footer */}
          <View
            style={{
              padding: 15,
              borderTopWidth: 1,
              borderColor: theme.border,
              backgroundColor: theme.card,
            }}
          >
            <Text style={{ color: theme.text, fontSize: 16 }}>
              Total: Rp {totalPrice}
            </Text>

            <TouchableOpacity
              onPress={checkout}
              style={{
                marginTop: 10,
                backgroundColor: "green",
                padding: 12,
                borderRadius: 10,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white" }}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}