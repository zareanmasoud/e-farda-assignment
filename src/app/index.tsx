import { skipToken, useQuery } from '@tanstack/react-query';
import debounce from 'lodash.debounce';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { UserList } from '../components/user-list';
import { getUsers } from '../users';

export default function UsersScreen() {
  const [input, setInput] = useState('');
  const [search, setSearch] = useState<string | null>('');
  const updateSearch = useMemo(() => debounce(setSearch, 500), []);

  useEffect(() => () => updateSearch.cancel(), [updateSearch]);

  const { data, isError, isFetching, isPending } = useQuery({
    queryKey: ['users', search],
    queryFn: search === null ? skipToken : ({ signal }) => getUsers(search, signal),
  });

  function changeSearch(text: string) {
    setInput(text);
    setSearch(null);
    updateSearch(text.trim().toLowerCase().replace(/\s+/g, ' '));
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Users</Text>
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={changeSearch}
          placeholder="Search by name"
          returnKeyType="search"
          style={styles.input}
          value={input}
        />
        {isPending || isFetching ? (
          <Text>Loading...</Text>
        ) : isError ? (
          <Text>Could not load users.</Text>
        ) : (
          <UserList users={data} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 8, padding: 12, fontSize: 16 },
});
