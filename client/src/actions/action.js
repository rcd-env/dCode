"use server";

async function explainCode(prevState, formData) {
  try {
    const language = formData.get("language");
    const code = formData.get("code");

    const response = await fetch(
      import.meta.env.VITE_API_BASE_URL
        ? `${import.meta.env.VITE_API_BASE_URL}/api/v1/code/explain-code`
        : "http://localhost:8080/api/v1/code/explain-code",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      }
    );

    if (!response.ok) {
      return {
        success: false,
        error: "Failed to fetch the explaination.",
      };
    }

    const data = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: "An error occured " + error.message,
    };
  }
}

export { explainCode };
