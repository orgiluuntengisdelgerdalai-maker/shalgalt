import {
  Timestamp,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';

export const LEADERBOARD_COLLECTION = 'leaderboard_entries';

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  maxScore: number;
  percentage: number;
  letterGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  durationSeconds: number;
  createdAtMs: number;
}

export interface CreateLeaderboardInput {
  playerName: string;
  score100: number;
  letterGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  durationSeconds: number;
}

function generateEntryId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `entry_${Date.now()}_${rand}`;
}

export async function saveLeaderboardScore(input: CreateLeaderboardInput): Promise<string> {
  const cleanName = input.playerName.trim().slice(0, 60);
  if (!cleanName) {
    throw new Error('Нэр хоосон байж болохгүй.');
  }

  const safeScore100 = Math.max(0, Math.min(100, Math.round(input.score100)));
  const safeDuration = Math.max(0, Math.min(86400, Math.round(input.durationSeconds)));
  const entryId = generateEntryId();
  const docPath = `${LEADERBOARD_COLLECTION}/${entryId}`;

  try {
    await setDoc(doc(db, LEADERBOARD_COLLECTION, entryId), {
      playerName: cleanName,
      score: safeScore100,
      maxScore: 100,
      percentage: safeScore100,
      letterGrade: input.letterGrade,
      durationSeconds: safeDuration,
      createdAt: serverTimestamp(),
    });
    return entryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export function subscribeLeaderboard(
  onUpdate: (entries: LeaderboardEntry[]) => void,
  onError: (err: Error) => void
): () => void {
  const q = query(
    collection(db, LEADERBOARD_COLLECTION),
    orderBy('score', 'desc'),
    limit(100)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: LeaderboardEntry[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        const rawScore = typeof data.score === 'number' ? data.score : 0;
        const rawMax = typeof data.maxScore === 'number' ? data.maxScore : 100;
        const normalized100 =
          rawMax === 30 ? Math.round((rawScore / 30) * 100) : Math.max(0, Math.min(100, Math.round(rawScore)));

        return {
          id: d.id,
          playerName: typeof data.playerName === 'string' ? data.playerName : 'Нэргүй',
          score: normalized100,
          maxScore: 100,
          percentage: normalized100,
          letterGrade:
            data.letterGrade === 'A' ||
            data.letterGrade === 'B' ||
            data.letterGrade === 'C' ||
            data.letterGrade === 'D' ||
            data.letterGrade === 'F'
              ? data.letterGrade
              : 'F',
          durationSeconds: typeof data.durationSeconds === 'number' ? data.durationSeconds : 0,
          createdAtMs: ts,
        };
      });

      items.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (a.durationSeconds !== b.durationSeconds) return a.durationSeconds - b.durationSeconds;
        return a.createdAtMs - b.createdAtMs;
      });

      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, LEADERBOARD_COLLECTION);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}
