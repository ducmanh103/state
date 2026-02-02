import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type ColorButtonProps = {
  title: string;
  color: string;
  onPress: (color: string) => void;
};

function ColorButton({ title, color, onPress }: ColorButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={() => onPress(color)}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function Index() {
  // state background cho component cha
  const [bgColor, setBgColor] = useState<string>("green");

  const changeColor = (color: string) => {
    setBgColor(color);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <ColorButton title="GREEN" color="green" onPress={changeColor} />
      <ColorButton title="BLUE" color="blue" onPress={changeColor} />
      <ColorButton title="BROWN" color="brown" onPress={changeColor} />
      <ColorButton title="YELLOW" color="yellow" onPress={changeColor} />
      <ColorButton title="RED" color="red" onPress={changeColor} />
      <ColorButton title="BLACK" color="black" onPress={changeColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    width: "80%",
    paddingVertical: 14,
    borderRadius: 6,
    marginVertical: 8,
    alignItems: "center",
  },
  text: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
