import { TouchableOpacity, StyleSheet, View, Text } from "react-native";
import { Todo } from "./Todo";

interface TodoItemProps {
  item: Todo;
  toggleTodo: (id: number, completed: boolean) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
}

export default function Row({ item, toggleTodo, deleteTodo }: TodoItemProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => toggleTodo(item.id, item.completed)}
      onLongPress={() => deleteTodo(item.id)}
    >
      <Text style={[
        styles.text,
        item.completed && styles.done
      ]}>
        {item.text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  text: {
    fontSize: 16,
  },
  done: {
    textDecorationLine: "line-through",
    color: "#888"
  }
});
