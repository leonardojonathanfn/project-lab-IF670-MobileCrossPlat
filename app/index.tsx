import { Text, View, Button, Image, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { Camera } from "expo-camera";
import { File, Paths, Directory } from "expo-file-system";

export default function Index() {
  const [image, setImage] = useState<string | null>(null);
  const [savedFiles, setSavedFiles] = useState<string[]>([]);

  const openCamera = async () => {
    const permission = await Camera.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission is required!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Gallery permission is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveImageLocally = async () => {
    if (!image) {
      alert("No image to save!");
      return;
    }

    try {
      const fileName = `image_${Date.now()}.jpg`;
      const newPath = Paths.document.uri + fileName;

      const sourceFile = new File(image);
      const destinationFile = new File(newPath);

      await sourceFile.copy(destinationFile);

      const exists = await destinationFile.exists;
      console.log("Saved to:", newPath);
      console.log("File exists:", exists);

      setImage(newPath);

      alert("Image saved locally!");

      loadSavedImages();
    } catch (error) {
      console.log(error);
      alert("Failed to save image");
    }
  };

  const loadSavedImages = async () => {
    try {
      const dir = new Directory(Paths.document);
      const files = await dir.list();

      const fileUris = files
        .filter((file: any) => file.name.endsWith(".jpg"))
        .map((file: any) => Paths.document.uri + file.name);

      setSavedFiles(fileUris);
      console.log("Saved files:", fileUris);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.text}>Leonardo Jonathan fernandez Namlay - 00000058084</Text>

      <View style={styles.button}>
        <Button title="OPEN CAMERA" onPress={openCamera} />
      </View>

      <View style={styles.button}>
        <Button title="OPEN GALLERY" onPress={openGallery} />
      </View>

      <View style={styles.button}>
        <Button title="SAVE IMAGE (LOCAL)" onPress={saveImageLocally} />
      </View>

      <View style={styles.button}>
        <Button title="SHOW SAVED IMAGES" onPress={loadSavedImages} />
      </View>

      {image && (
        <Image source={{ uri: image }} style={styles.image} />
      )}

      <Text style={{ marginTop: 20 }}>Saved Images:</Text>

      {savedFiles.map((uri, index) => (
        <Image key={index} source={{ uri }} style={styles.smallImage} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  text: {
    marginBottom: 10,
  },
  button: {
    marginVertical: 5,
    width: 200,
  },
  image: {
    width: 250,
    height: 200,
    marginTop: 20,
  },
  smallImage: {
    width: 100,
    height: 80,
    marginVertical: 5,
  },
});