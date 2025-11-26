/**
 * Service for communicating with the backend API.
 */

// The base URL for the API is read from a Vite environment variable.
// See the .env file in the /frontend directory.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Uploads the query history file to the backend for analysis.
 * @param file The CSV file containing query history.
 * @returns The response from the backend.
 */
export const uploadQueryHistory = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${API_BASE_URL}/upload/query_history`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error uploading query history:', error);
    throw error;
  }
};