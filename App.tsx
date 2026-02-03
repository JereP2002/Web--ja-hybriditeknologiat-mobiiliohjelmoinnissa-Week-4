import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Row from './Row';
import { Todo } from './Todo';

const STORAGE_KEY = "TODOS";

export default function App() {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState<string>("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      setTodos(JSON.parse(data));
    }
  };

  const saveTodos = async (newTodos: Todo[]) => {
    setTodos(newTodos);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
  };

  const addTodo = async () => {
    if (!inputText.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputText,
      completed: false
    };

    const updated = [...todos, newTodo];
    await saveTodos(updated);
    setInputText("");
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    const updated = todos.map(t =>
      t.id === id ? { ...t, completed: !completed } : t
    );
    await saveTodos(updated);
  };

  const deleteTodo = async (id: number) => {
    const updated = todos.filter(t => t.id !== id);
    await saveTodos(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo list</Text>
      <StatusBar style="auto" />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="New task..."
        />
        <TouchableOpacity style={styles.button} onPress={addTodo}>
          <Text style={{ color: 'white' }}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        style={{ width: "100%" }}
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Row
            item={item}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: "row",
    marginBottom: 15,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 6,
    marginLeft: 10,
  },
});
