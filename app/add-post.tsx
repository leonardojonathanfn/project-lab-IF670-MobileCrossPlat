import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { router } from "expo-router";
import { postData } from "@/services/api";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await postData({
        title,
        body,
        userId: 1, // dummy user
      });

      if (res.status === 201) {
        console.log("Post created:", res.data);
        router.back(); // go back to home
      }
    } catch (err) {
      console.log("error", err);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Body</Text>
      <TextInput
        value={body}
        onChangeText={setBody}
        style={{ borderWidth: 1, marginBottom: 20 }}
      />

      <Pressable
        onPress={handleSubmit}
        style={{ backgroundColor: "green", padding: 10 }}
      >
        <Text style={{ color: "#fff" }}>Submit</Text>
      </Pressable>

      <Pressable
        onPress={() => router.back()}
        style={{ backgroundColor: "gray", padding: 10, marginTop: 10 }}
      >
        <Text style={{ color: "#fff" }}>Cancel</Text>
      </Pressable>
    </View>
  );
}