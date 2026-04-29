const API_URL =
  "https://script.google.com/macros/s/AKfycbxaRaukuXezVDa12fIn4wYhNb1brDYmfgYpgSSVT44e863GmmSuVluCx1b9xrqWzVVm/exec";

const ACCESS_TOKEN = "secureToken123";

export const getOrders = async () => {

  try {

    console.log("API URL:", API_URL);

    const response = await fetch(
      `${API_URL}?accessToken=${ACCESS_TOKEN}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({})
      }
    );

    console.log(
      "Response Status:",
      response.status
    );

    // Read response as text first
    const text = await response.text();

    console.log(
      "Raw Response:",
      text
    );

    // Check empty response
    if (!text) {

      throw new Error(
        "Empty response from API"
      );
    }

    // Convert text to JSON
    const data = JSON.parse(text);

    // Return parsed data
    return data;

  } catch (error) {

    console.error(
      "API Fetch Error:",
      error
    );

    throw error;
  }
};