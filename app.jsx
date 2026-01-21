import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [todo, setTodo] = useState("");
  const [list, setList] = useState([]);

  // ambil data saat app dibuka
  useEffect(() => {
    AsyncStorage.getItem("todoData").then((data) => {
      if (data) {
        setList(JSON.parse(data));
      }
    });
  }, []);

  // simpan data tiap ada perubahan
  useEffect(() => {
    AsyncStorage.setItem("todoData", JSON.stringify(list));
  }, [list]);

  const tambahTodo = () => {
    if (todo === "") return;

    const dataBaru = {
      id: Date.now().toString(),
      text: todo,
      done: false,
    };

    setList([dataBaru, ...list]);
    setTodo("");
  };

  const cekTodo = (id) => {
    const hasil = list.map((item) => {
      if (item.id === id) {
        item.done = !item.done;
      }
      return item;
    });
    setList(hasil);
  };

  const hapusTodo = (id) => {
    const hasil = list.filter((item) => item.id !== id);
    setList(hasil);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Todo List</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Tulis todo..."
          value={todo}
          onChangeText={setTodo}
          style={styles.input}
        />
        <TouchableOpacity onPress={tambahTodo} style={styles.btn}>
          <Text style={{ color: "white" }}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity onPress={() => cekTodo(item.id)}>
              <Text style={{ fontSize: 18 }}>
                {item.done ? "☑️" : "⬜"}
              </Text>
            </TouchableOpacity>

            <Text
              style={[
                styles.text,
                item.done && { textDecorationLine: "line-through" },
              ]}
            >
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => hapusTodo(item.id)}>
              <Text style={{ color: "red" }}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  judul: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 8,
    borderRadius: 5,
  },
  btn: {
    backgroundColor: "black",
    padding: 10,
    marginLeft: 8,
    borderRadius: 5,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  text: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
});
