import { View, Text, Alert } from "react-native";
import { FAB, Card, Checkbox, IconButton } from "react-native-paper";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { getDB } from "../../lib/database";

export default function Home() {
  const [items, setItems] = useState<any[]>([]);

  const loadItems = () => {
    try {
      const db = getDB();

      const result = db.getAllSync(
        "SELECT * FROM items WHERE checked = 0"
      );

      setItems(result);
    } catch (error) {
      console.log("Load home error:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadItems();
    }, [])
  );

  const markDone = (id: number) => {
    try {
      const db = getDB();

      db.runSync(
        "UPDATE items SET checked = 1 WHERE id = ?",
        [id]
      );

      loadItems();
    } catch (error) {
      console.log("Mark done error:", error);
    }
  };

  const deleteItem = (id: number) => {
    Alert.alert(
      "Hapus Item",
      "Yakin mau hapus item ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => {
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
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", color: "white" }}>
        GroceryList
      </Text>

      <Text style={{ color: "gray", marginBottom: 16 }}>
        {items.length} items remaining
      </Text>

      {items.length === 0 && (
        <Text style={{ color: "gray" }}>
          Belum ada item
        </Text>
      )}

      {items.map(item => (
        <Card key={item.id} style={{ marginBottom: 12 }}>
          <Card.Content
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* LEFT SIDE */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flex: 1,
              }}
            >
              <Checkbox
                status="unchecked"
                onPress={() => markDone(item.id)}
              />
              <Text style={{ color: "white", flexShrink: 1 }}>
                {item.name} ({item.qty}) - {item.category}
              </Text>
            </View>

            {/* RIGHT SIDE BUTTONS */}
            <View style={{ flexDirection: "row" }}>
              <IconButton
                icon="pencil"
                onPress={() =>
                  router.push({
                    pathname: "/edit-item/[id]",
                    params: { id: item.id.toString() },
                  })
                }
              />
              <IconButton
                icon="delete"
                iconColor="red"
                onPress={() => deleteItem(item.id)}
              />
            </View>
          </Card.Content>
        </Card>
      ))}

      <FAB
        icon="plus"
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
        }}
        onPress={() => router.push("/add-item")}
      />
    </View>
  );
}