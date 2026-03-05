import { View } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import { getDB } from "../../lib/database";

export default function EditItem() {
  const { id } = useLocalSearchParams();
  const itemId = Number(id);

  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const db = getDB();

    const item = db.getFirstSync<any>(
      "SELECT * FROM items WHERE id = ?",
      [itemId]
    );

    if (item) {
      setName(item.name);
      setQty(item.qty);
      setCategory(item.category);
    }
  }, []);

  const updateItem = () => {
    if (!name.trim()) return;

    const db = getDB();

    db.runSync(
      "UPDATE items SET name = ?, qty = ?, category = ? WHERE id = ?",
      [name, qty, category, itemId]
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

      <Button
        mode="contained"
        style={{ marginTop: 20 }}
        onPress={updateItem}
      >
        Update
      </Button>
    </View>
  );
}