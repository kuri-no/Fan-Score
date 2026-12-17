import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // マイグレーションなど Prisma CLI 用の接続先。アプリの実行時は src/lib/prisma.ts の DATABASE_URL を使う
    // prisma generate は DB に接続しないため、未設定（CI など）でも失敗しないよう env() ではなく process.env で読む
    url: process.env.DIRECT_URL ?? '',
  },
});
