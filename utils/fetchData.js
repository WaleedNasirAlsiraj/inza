export async function fetchData(queryUrl) {
  try {
    let response = await fetch(queryUrl, {
      cache: "no-store",
      credentials: "same-origin",
    });
    let data = await response.json();
    return data.result;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}
