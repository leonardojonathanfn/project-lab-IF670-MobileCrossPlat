import { useState } from "react";
import { Text, View } from "react-native";
import { CustomTextInput, NIMInput } from "./input"; // adjust path if needed

export default function Index() {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const handleChangeMyName = (value: string) => {
    setName(value);
  };

  const handleChangeNIM = (value: string) => {
    setNim(value);
  };

  return (
    <View>
      <Text>{name} - {nim}</Text>

      <CustomTextInput 
        input={name} 
        onChange={handleChangeMyName} 
      />

      <Text> - </Text>

      <NIMInput 
        input={nim} 
        onChange={handleChangeNIM} 
      />
    </View>
  );
}