import { View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { router } from "expo-router";
import { useState } from "react";
import { getDB } from "../lib/database";

export default function AddItem() {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [category, setCategory] = useState("");

  const saveItem = () => {
    if (!name.trim()) return;

    const db = getDB(); 

    db.runSync(
      "INSERT INTO items (name, qty, category, checked) VALUES (?, ?, ?, 0)",
      [name, qty, category]
    );

    router.back();
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput
        label="Nama Item"
        value={name}
        onChangeText={setName}
        mode="outlined"
      />

      <TextInput
        label="Jumlah"
        value={qty}
        onChangeText={setQty}
        mode="outlined"
        style={{ marginTop: 12 }}
      />

      <TextInput
        label="Kategori"
        value={category}
        onChangeText={setCategory}
        mode="outlined"
        style={{ marginTop: 12 }}
      />

      <Button mode="contained" style={{ marginTop: 20 }} onPress={saveItem}>
        Simpan
      </Button>
    </View>
  );
}