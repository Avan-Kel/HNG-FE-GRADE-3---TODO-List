// import React from "react";
// import { TouchableOpacity, Text } from "react-native";
// import styled, { useTheme } from "styled-components/native";
// import { useMutation } from "convex/react";

// const Row = styled.View`
//   flex-direction: row;
//   align-items: center;
//   padding: 12px;
//   border-radius: 8px;
//   margin-bottom: 8px;
//   background-color: ${(p) => p.theme.card};
// ` as any;

// const Title = styled.Text`
//   flex: 1;
//   color: ${(p) => p.theme.text};
// ` as any;

// export default function TodoRow({ todo, onLongPress, isActive }: any) {
//   const theme = useTheme();
//   const toggle = useMutation("toggleComplete");
//   const remove = useMutation("deleteTodo");

//   return (
//     <TouchableOpacity onLongPress={onLongPress} activeOpacity={0.9}>
//       <Row style={{ opacity: isActive ? 0.9 : 1 }}>
//         <TouchableOpacity
//           onPress={() => toggle({ id: todo._id })}
//           accessibilityLabel="Toggle complete"
//         >
//           <Circle completed={todo.completed} />
//         </TouchableOpacity>

//         <Title
//           style={{
//             textDecorationLine: todo.completed ? "line-through" : "none",
//           }}
//         >
//           {todo.title}
//         </Title>

//         <TouchableOpacity
//           onPress={() => remove({ id: todo._id })}
//           accessibilityLabel="Delete todo"
//         >
//           <Text style={{ color: theme.subdued }}>✕</Text>
//         </TouchableOpacity>
//       </Row>
//     </TouchableOpacity>
//   );
// }

// const Circle = styled.View<{ completed?: boolean }>`
//   width: 18px;
//   height: 18px;
//   border-radius: 9px;
//   border-width: 2px;
//   border-color: ${(p) => (p.completed ? p.theme.accent : p.theme.subdued)};
//   background-color: ${(p) => (p.completed ? p.theme.accent : "transparent")};
//   margin-right: 12px;
// ` as any;
