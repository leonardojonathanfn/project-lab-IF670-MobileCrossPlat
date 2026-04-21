import { Drawer } from "expo-router/drawer";
import { Text, View, Switch, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppProvider, useApp } from "../context/AppContext";

function DrawerLayout() {
  const { darkMode, toggleDarkMode, cart } = useApp();

  const theme = {
    bg: darkMode ? "#0f172a" : "#eaf1f8",
    text: darkMode ? "#e2e8f0" : "#0f172a",
    card: darkMode ? "#1e293b" : "#ffffff",
    border: darkMode ? "#334155" : "#cbd5e1",
    accent: "#3b82f6",
  };

  return (
    <Drawer
      screenOptions={({ navigation }) => ({
        // ✅ HEADER
        headerStyle: {
          backgroundColor: theme.bg,
        },
        headerTintColor: theme.text,

        // ✅ THIS FIXES DRAWER COLOR
        drawerStyle: {
          backgroundColor: theme.bg,
        },

        // ✅ TEXT COLORS IN DRAWER (important)
        drawerActiveTintColor: theme.text,
        drawerInactiveTintColor: theme.text,

        // optional: remove weird highlight
        drawerActiveBackgroundColor: theme.card,

        // ✅ CART ICON
        headerRight: () => (
          <TouchableOpacity
            onPress={() => navigation.navigate("cart")}
            style={{ marginRight: 15 }}
          >
            <View>
              <Ionicons name="cart" size={24} color={theme.text} />

              {cart.length > 0 && (
                <View
                  style={{
                    position: "absolute",
                    right: -5,
                    top: -5,
                    backgroundColor: "#ef4444",
                    borderRadius: 10,
                    paddingHorizontal: 5,
                  }}
                >
                  <Text style={{ color: "white", fontSize: 10 }}>
                    {cart.reduce((sum: number, item: any) => sum + item.qty, 0)}
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ),
      })}

      // ✅ CUSTOM DRAWER CONTENT
      drawerContent={(props) => (
        <View
          style={{
            flex: 1,
            padding: 20,
            backgroundColor: theme.bg, // THIS ALSO MATTERS
          }}
        >
          {/* Close */}
          <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <Ionicons
              name="close"
              size={28}
              color={theme.text}
              onPress={() => props.navigation.closeDrawer()}
            />
          </View>

          {/* Links */}
          <View style={{ marginTop: 60 }}>
            <View style={{ gap: 20 }}>
              {[
                { name: "Home", route: "index", icon: "home" },
                { name: "Wishlist", route: "wishlist", icon: "bookmark" },
                { name: "History", route: "history", icon: "time" },
                { name: "Profile", route: "profile", icon: "person" },
              ].map((item) => (
                <TouchableOpacity
                  key={item.route}
                  onPress={() => props.navigation.navigate(item.route)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={20}
                    color={theme.text}
                  />
                  <Text style={{ color: theme.text, fontSize: 16 }}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Spacer */}
          <View style={{ flex: 1 }} />

          {/* Dark Mode */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopWidth: 1,
              borderColor: theme.border,
              paddingTop: 10,
            }}
          >
            <Text style={{ color: theme.text }}>Dark Mode</Text>
            <Switch value={darkMode} onValueChange={toggleDarkMode} />
          </View>
        </View>
      )}
    >
      <Drawer.Screen name="index" options={{ title: "Home" }} />
      <Drawer.Screen name="cart" options={{ title: "Cart" }} />
      <Drawer.Screen name="wishlist" options={{ title: "Wishlist" }} />
      <Drawer.Screen name="history" options={{ title: "History" }} />
      <Drawer.Screen name="profile" options={{ title: "Profile" }} />
    </Drawer>
  );
}

export default function Layout() {
  return (
    <AppProvider>
      <DrawerLayout />
    </AppProvider>
  );
}