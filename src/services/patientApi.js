
const API_URL = import.meta.env.VITE_API_URL;

const USERNAME = import.meta.env.VITE_API_USERNAME;
const PASSWORD = import.meta.env.VITE_API_PASSWORD;

// Fetch all patient records
export const getPatients = async () => {
  try {
    const credentials = btoa(`${USERNAME}:${PASSWORD}`);

    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Basic ${credentials}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("Patient API Error:", error);
    throw error;
  }
};

// Get only Jessica Taylor
export const getJessicaTaylor = async () => {
  const patients = await getPatients();

  const jessica = patients.find(
    (patient) =>
      patient.name?.toLowerCase() === "jessica taylor"
  );

  if (!jessica) {
    throw new Error("Jessica Taylor not found");
  }

  return jessica;
};
