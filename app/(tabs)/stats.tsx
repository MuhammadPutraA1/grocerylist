import { View, Text } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { getDB } from "../../lib/database";

type CategoryStat = {
  category: string;
  total: number;
};

export default function Stats() {
  const [total, setTotal] = useState(0);
  const [done, setDone] = useState(0);
  const [pending, setPending] = useState(0);
  const [categories, setCategories] = useState<CategoryStat[]>([]);

  const loadStats = () => {
    try {
      const db = getDB();

      const totalRes = db.getFirstSync<any>(
        "SELECT COUNT(*) as total FROM items"
      );
      setTotal(totalRes?.total ?? 0);

      const doneRes = db.getFirstSync<any>(
        "SELECT COUNT(*) as total FROM items WHERE checked = 1"
      );
      setDone(doneRes?.total ?? 0);

      const pendingRes = db.getFirstSync<any>(
        "SELECT COUNT(*) as total FROM items WHERE checked = 0"
      );
      setPending(pendingRes?.total ?? 0);

      const categoryRes = db.getAllSync<CategoryStat>(
        `SELECT category, COUNT(*) as total
         FROM items
         GROUP BY category`
      );

      setCategories(categoryRes);
    } catch (error) {
      console.log("Stats error:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, color: "white", fontWeight: "bold" }}>
        Statistics
      </Text>

      <Text style={{ color: "gray", marginTop: 12 }}>
        Total item: {total}
      </Text>
      <Text style={{ color: "gray" }}>
        Belum dibeli: {pending}
      </Text>
      <Text style={{ color: "gray" }}>
        Sudah dibeli: {done}
      </Text>

      <Text
        style={{
          color: "white",
          marginTop: 20,
          fontWeight: "bold",
        }}
      >
        Per Kategori
      </Text>

      {categories.length === 0 && (
        <Text style={{ color: "gray" }}>
          Belum ada data
        </Text>
      )}

      {categories.map(cat => (
        <Text key={cat.category} style={{ color: "gray" }}>
          {cat.category || "Tanpa kategori"}: {cat.total}
        </Text>
      ))}
    </View>
  );
}