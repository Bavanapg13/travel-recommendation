async function loadRecommendations(){
  const response = await fetch('./travel_recommendation_api.json');
  if (!response.ok) throw new Error('Unable to load data');
  return await response.json();
}
// TODO: Add search and clear event listeners. Normalize the input,
// select the appropriate category, and render each destination with an image.
