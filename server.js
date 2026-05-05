import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/api/contests', async (req, res) => {
  console.log('[API] Contest fetch request received');
  try {
    const contests = [];
    const username = process.env.VITE_CLIST_CLIENT_ID || 'fRtBUcdHLP4K7KdIRJDyTCOsJaKFF1ykZIeaOsOA';
    const apiKey = process.env.CLIST_CLIENT_SECRET || 'pbkdf2_sha256$870000$sUEWYU8dCKYIgfcIrI3cvk$BItodU9xqW4yfyC09z0ambTmd9e265DzWslhzDd4UZs=';

    console.log(`[Clist] Fetching with username: ${username.substring(0, 5)}...`);

    // Use Clist API v4 - It aggregates ALL platforms including LeetCode and Codeforces
    const response = await fetch(`https://clist.by/api/v4/contest/?upcoming=true&order_by=start&limit=20`, {
      headers: {
        'Authorization': `ApiKey ${username}:${apiKey}`
      }
    });

    if (response.ok) {
      const data = await response.json();
      console.log(`[Clist] Success! Found ${data.objects?.length || 0} contests.`);
      
      if (data.objects && data.objects.length > 0) {
        const formatted = data.objects.map(c => ({
          id: `clist-${c.id}`,
          resource: c.resource,
          event: c.event,
          start: c.start,
          duration: c.duration // duration in seconds
        }));
        contests.push(...formatted);
      }
    } else {
      console.error(`[Clist] API Error: ${response.status} ${response.statusText}`);
      // Fallback to Codeforces if Clist fails
      console.log('[Fallback] Attempting Codeforces direct fetch...');
      const cfResponse = await fetch('https://codeforces.com/api/contest.list?gym=false');
      const cfData = await cfResponse.json();
      if (cfData.status === 'OK') {
        const upcomingCf = cfData.result
          .filter(c => c.phase === 'BEFORE')
          .map(c => ({
            id: `cf-${c.id}`,
            resource: 'Codeforces',
            event: c.name,
            start: new Date(c.startTimeSeconds * 1000).toISOString(),
            duration: c.durationSeconds
          }));
        contests.push(...upcomingCf);
        console.log(`[Fallback] Found ${upcomingCf.length} Codeforces contests.`);
      }
    }

    // Sort and return
    const sortedContests = contests.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
    console.log(`[API] Returning ${sortedContests.length} total contests.`);
    res.json({ objects: sortedContests });

  } catch (error) {
    console.error('[API] Fatal Error:', error);
    res.status(500).json({ error: 'Failed to fetch contests', objects: [] });
  }
});

// OAuth Callback handler
app.get('/api/auth/callback/clist', (req, res) => {
  const { code } = req.query;
  console.log('Received OAuth code:', code);
  // In a real app, we would exchange the code for a token here.
  res.redirect('/');
});

// Serve Vite app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
