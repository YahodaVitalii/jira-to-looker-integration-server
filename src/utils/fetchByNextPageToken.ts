const fetchByNextPageToken = async <T>(
  fetchFunction: (params: {
    nextPageToken: string | null;
  }) => Promise<{ items: T[]; nextPageToken?: string | null }>,
  params: Record<string, never>,
): Promise<T[]> => {
  const allItems: T[] = [];
  let nextPageToken: string | null = null;
  do {
    // eslint-disable-next-line no-await-in-loop
    const data: any = await fetchFunction({ ...params, nextPageToken });
    allItems.push(...data.issues);
    nextPageToken = data.nextPageToken || null;
  } while (nextPageToken);
  return allItems;
};
export default fetchByNextPageToken;
