fetch('http://localhost:3001/api/roast', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://en.wikipedia.org/wiki/Main_Page', personality: 'Funny' })
}).then(res => res.json()).then(console.log).catch(console.error);
