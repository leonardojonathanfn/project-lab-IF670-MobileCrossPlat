import { View, Text, Image, FlatList, TouchableOpacity } from "react-native";
import Swiper from "react-native-swiper";
import { Ionicons } from "@expo/vector-icons";
import products from "../data/products";
import { useApp } from "../context/AppContext";
import { useNavigation } from "expo-router";
import { useEffect } from "react";

export default function Home() {
  const {
    removeFromWishlist,
    addToCart,
    addToWishlist,
    cart,
    wishlist,
    darkMode,
    updateQuantity,
  } = useApp();

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: "K-Artu",
    });
  }, []);

  const theme = {
    bg: darkMode ? "#121212" : "#f2f2f2",
    text: darkMode ? "#ffffff" : "#000000",
    card: darkMode ? "#1f1f1f" : "#ffffff",
    border: darkMode ? "#2c2c2c" : "#e0e0e0",
  };

  const getQty = (id: number) => {
    const item = cart.find((i: any) => i.id === id);
    return item ? item.qty : 0;
  };

  const isWishlisted = (id: number) => {
    return wishlist.some((item: any) => item.id === id);
  };

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentContainerStyle={{ padding: 10, backgroundColor: theme.bg }}
      
      columnWrapperStyle={{
        alignItems: "stretch",
      }}

      ListHeaderComponent={
        <View style={{ height: 200 }}>
          <Swiper autoplay>
            {products.slice(0, 5).map((item) => (
              <View
                key={item.id}
                style={{ alignItems: "center", justifyContent: "center" }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "90%", height: 180 }}
                  resizeMode="contain"
                />
                <Text style={{ color: theme.text }}>{item.name}</Text>
              </View>
            ))}
          </Swiper>
        </View>
      }

      renderItem={({ item }) => {
        const qty = getQty(item.id);
        const wishlisted = isWishlisted(item.id);

        return (
          <View
            style={{
              flex: 1,
              margin: 5,
              backgroundColor: theme.card,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: theme.border,
              overflow: "hidden",
              elevation: 2,
            }}
          >
            {/* Wishlist */}
            <TouchableOpacity
              onPress={() =>
                wishlisted
                  ? removeFromWishlist(item.id)
                  : addToWishlist(item)
              }
              style={{
                position: "absolute",
                top: 5,
                right: 5,
                zIndex: 1,
              }}
            >
              <Ionicons
                name={wishlisted ? "bookmark" : "bookmark-outline"}
                size={22}
                color={
                  wishlisted
                    ? darkMode
                      ? "white"
                      : "black"
                    : "gray"
                }
              />
            </TouchableOpacity>

            {/* Image */}
            <View
              style={{
                height: 140,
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
            <View style={{ padding: 8 }}>
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{
                  color: theme.text,
                  fontSize: 12,
                }}
              >
                {item.name}
              </Text>

              <Text style={{ color: theme.text, fontSize: 12 }}>
                Rp {item.price}
              </Text>

              <Text style={{ color: theme.text }}>
                Qty: {qty}
              </Text>
            </View>

            {/* Buttons */}
            <View style={{ flexDirection: "row", marginTop: "auto" }}>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, -1)}
                style={{
                  flex: 1,
                  backgroundColor: "red",
                  padding: 8,
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white" }}>-</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => addToCart(item)}
                style={{
                  flex: 1,
                  backgroundColor: "green",
                  padding: 8,
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white" }}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      }}
    />
  );
}