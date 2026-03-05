import { View, Text, Alert } from "react-native";
import { useCallback, useState } from "react";
import { Card, IconButton } from "react-native-paper";
import { useFocusEffect } from "expo-router";
import { getDB } from "../../lib/database";

type Item = {
  id: number;
  name: string;
  qty: string;
  category: string;
  checked: number;
};

export default function History() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Load data (SYNC)
  const loadItems = () => {
    try {
      setLoading(true);
      const db = getDB();

      const result = db.getAllSync<Item>(
        "SELECT * FROM items WHERE checked = 1"
      );

      setItems(result);
    } catch (error) {
      console.log("Load history error:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadItems();
    }, [])
  );

 
  const removeItem = (id: number) => {
    try {
      const db = getDB();

      db.runSync(
        "DELETE FROM items WHERE id = ?",
        [id]
      );

      loadItems();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  const confirmDelete = (id: number) => {
    Alert.alert(
      "Hapus Item",
      "Yakin mau hapus item ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => removeItem(id),
        },
      ]
    );
  };

  return (
    <View style={{ padding: 16 }}>
      <Text
        style={{
          fontSize: 22,
          color: "white",
          fontWeight: "bold",
        }}
      >
        History
      </Text>

      <Text style={{ color: "gray", marginBottom: 16 }}>
        Daftar item yang sudah dibeli
      </Text>

      {!loading && items.length === 0 && (
        <Text style={{ color: "gray" }}>
          Belum ada item di history
        </Text>
      )}

      {items.map(item => (
        <Card key={item.id} style={{ marginBottom: 12 }}>
          <Card.Title
            title={`${item.name} (${item.qty})`}
            subtitle={item.category || "Tanpa kategori"}
            right={() => (
              <IconButton
                icon="delete"
                iconColor="red"
                onPress={() => confirmDelete(item.id)}
              />
            )}
          />
        </Card>
      ))}
    </View>
  );
}