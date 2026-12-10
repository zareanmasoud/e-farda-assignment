import { FlashList } from '@shopify/flash-list';
import { memo } from 'react';
import { StyleSheet, Text } from 'react-native';

import { type User } from '../users';

const UserRow = memo(function UserRow({ name }: { name: string }) {
  return <Text style={styles.row}>{name}</Text>;
});

function renderUser({ item }: { item: User }) {
  return <UserRow name={`${item.firstName} ${item.lastName}`} />;
}

function userKey(user: User) {
  return String(user.id);
}

export function UserList({ users }: { users: User[] }) {
  return (
    <FlashList
      data={users}
      keyExtractor={userKey}
      keyboardDismissMode="on-drag"
      ListEmptyComponent={<Text>No users found.</Text>}
      renderItem={renderUser}
    />
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#ccc', fontSize: 16 },
});
