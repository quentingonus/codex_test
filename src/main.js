const status = document.getElementById('response');
try {
  const response = await fetch('/api/echo?message=verified');
  if (!response.ok) throw new Error('The API returned an error.');
  const { message } = await response.json();
  status.textContent = message;
} catch {
  status.textContent = 'The API is unavailable.';
}
