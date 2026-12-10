import axios from 'axios';

export type User = {
  id: number;
  firstName: string;
  lastName: string;
};

export async function getUsers(search: string, signal: AbortSignal) {
  const { data } = await axios.get<{ users: User[] }>(
    `https://dummyjson.com/users${search ? '/search' : ''}`,
    {
      params: { limit: 0, q: search.split(' ')[0] || undefined },
      signal,
      timeout: 10000,
    },
  );

  return data.users.filter(({ firstName, lastName }) =>
    `${firstName} ${lastName}`.toLowerCase().includes(search),
  );
}
