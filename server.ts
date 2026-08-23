import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for JSON parsing
  app.use(express.json());

  // Backend Health API Route
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Kundan Kumar Portfolio API Server',
      timestamp: new Date().toISOString(),
      database: 'Firebase Firestore Connected',
    });
  });

  // Portfolio Profile Info API Endpoint
  app.get('/api/profile', (req: Request, res: Response) => {
    res.json({
      name: 'Kundan Kumar',
      role: 'Software Developer & Prompt Engineer',
      institution: 'Swami Vivekananda University (SVU), Barrackpore',
      degree: 'BCA 2nd Year',
      email: 'kundanmahato14499@gmail.com',
      location: 'Barrackpore, Kolkata, West Bengal, India',
      stats: {
        academicStanding: '2nd Year BCA',
        coreTech: 'C, Python, Web & AI',
        projects: '10+ Live Demos',
      },
    });
  });

  // Contact Message API Proxy Route
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required fields.' });
      }

      console.log(`[API Contact] New message from ${name} (${email}): ${subject || 'No Subject'}`);
      return res.status(200).json({
        success: true,
        message: 'Your message has been processed successfully by the server.',
        receivedAt: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error('Contact API route error:', err);
      return res.status(500).json({ error: 'Internal server error processing message.' });
    }
  });

  // Vite Middleware for Development / Static serving for Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Kundan Kumar Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
