export const fetchData = async <T>(endpoint: string): Promise<T> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_TMDB_BASE_URL}${endpoint}`,
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      },
    );

    if (!response.ok) throw new Error(`Failed to fetch: ${endpoint}`);

    return response.json() as T;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
