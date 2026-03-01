import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';

import authRouter from './routes/auth';
import gameRouter from './routes/game';
import storeRouter from './routes/store';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/game', gameRouter);
app.use('/api/store', storeRouter);

app.get('/health', (req, res) => res.json({ status: 'NexusQuest API is running!' }));

// Apenas escuta se não estiver sendo testado pelo Jest
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`🚀 NexusQuest API started on http://localhost:${PORT}`);
    });
}

export default app;
