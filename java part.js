document.getElementById('identifyForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const color = document.getElementById('color').value;
  const material = document.getElementById('material').value;
  const shape = document.getElementById('shape').value;

  try {
    const response = await fetch('https://your-ngrok-subdomain.ngrok.io/identify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ color, material, shape })
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    document.getElementById('result').innerText = `Identified object: ${data.object}`;
  } catch (error) {
    document.getElementById('result').innerText = `Error: ${error.message}`;
  }
});
fetch("https://ngrok.com/docs/errors/err_ngrok_4018", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ color, material, shape })
})