import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TodoItem({ item, onToggle, onDelete }) {
  return (
    <View style={styles.item}>
      <TouchableOpacity onPress={() => onToggle(item.id)}>
        <Text style={styles.check}>
          {item.done ? "☑️" : "⬜"}
        </Text>
      </TouchableOpacity>

      <Text style={[styles.text, item.done && styles.done]}>
        {item.title}
      </Text>

      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Text style={styles.delete}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  check: { fontSize: 22, marginRight: 10 },
  text: { flex: 1, fontSize: 16 },
  done: { textDecorationLine: "line-through", color: "gray" },
  delete: { color: "red", fontWeight: "bold" },
});
