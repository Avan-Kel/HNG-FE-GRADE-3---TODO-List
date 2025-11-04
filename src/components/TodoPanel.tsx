// import React, { useMemo, useState } from 'react';
// import { ActivityIndicator, TextInput } from 'react-native';
// import styled, { useTheme } from 'styled-components/native';
// import { useQuery, useMutation } from 'convex/react';
// import DraggableFlatList, { RenderItemParams } from 'react-native-draggable-flatlist';
// import TodoRow from './TodoRow';

// const PanelWrap = styled.View`
//   margin-top: -40px;
//   padding: 20px;
//   align-items: center;
// `;

// const Card = styled.View`
//   width: 92%;
//   max-width: 540px;
//   background-color: ${(p) => p.theme.card};
//   border-radius: 12px;
//   padding: 12px;
//   box-shadow: 0px 6px 24px ${(p) => p.theme.shadow};
//   elevation: 10;
// ` as any;

// const Input = styled(TextInput)`
//   background-color: ${(p) => p.theme.input};
//   height: 48px;
//   border-radius: 8px;
//   padding: 0 12px;
//   margin-bottom: 8px;
// ` as any;

// export default function TodoPanel() {
//   const theme = useTheme();
//   const todos = useQuery('listTodos', {}) ?? [];
//   const addTodo = useMutation('addTodo');
//   const reorder = useMutation('reorderTodos');

//   const [text, setText] = useState('');
//   const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

//   const filtered = useMemo(() => {
//     return todos.filter((t: any) => {
//       if (filter === 'active') return !t.completed;
//       if (filter === 'completed') return t.completed;
//       return true;
//     });
//   }, [todos, filter]);

//   if (!todos) return <ActivityIndicator />;

//   const onSubmit = async () => {
//     if (!text.trim()) return;
//     await addTodo({ title: text.trim() });
//     setText('');
//   };

//   const onDragEnd = ({ data }: any) => {
//     // data is reordered; produce updates
//     const updates = data.map((item: any, idx: number) => ({ id: item._id, order: idx }));
//     reorder({ updates });
//   };

//   return (
//     <PanelWrap>
//       <Card>
//         <Input
//           placeholder="Create a new todo..."
//           value={text}
//           onChangeText={setText}
//           onSubmitEditing={onSubmit}
//           returnKeyType="done"
//           placeholderTextColor={theme.subdued}
//         />

//         <DraggableFlatList
//           data={filtered}
//           onDragEnd={onDragEnd}
//           keyExtractor={(item: any) => item._id}
//           renderItem={({ item, drag, isActive }: RenderItemParams<any>) => (
//             <TodoRow todo={item} onLongPress={drag} isActive={isActive} />
//           )}
//         />

//         {/* Footer filters */}
//         <CardFooter>
//           <FilterButton onPress={() => setFilter('all')}>All</FilterButton>
//           <FilterButton onPress={() => setFilter('active')}>Active</FilterButton>
//           <FilterButton onPress={() => setFilter('completed')}>Completed</FilterButton>
//         </CardFooter>
//       </Card>
//     </PanelWrap>
//   );
// }

// const CardFooter = styled.View`
//   flex-direction: row;
//   justify-content: space-around;
//   padding-top: 12px;
// `;

// const FilterButton = styled.TouchableOpacity`
//   padding: 8px 12px;
// ` as any;