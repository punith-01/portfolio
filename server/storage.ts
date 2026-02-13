import { type InsertMessage, type Message } from "@shared/schema";

export interface IStorage {
  createMessage(message: InsertMessage): Promise<void>;
}

// In-memory storage for local development without PostgreSQL
export class MemoryStorage implements IStorage {
  private messages: Message[] = [];
  private idCounter = 1;

  async createMessage(insertMessage: InsertMessage): Promise<void> {
    const message: Message = {
      id: this.idCounter++,
      ...insertMessage,
      createdAt: new Date(),
    };
    this.messages.push(message);
    console.log('Message saved (in-memory):', message);
  }
}

// Database storage for production
export class DatabaseStorage implements IStorage {
  private db: any;
  private messages: any;

  constructor() {
    // Lazy load to avoid early initialization errors
    import("./db").then(({ db }) => {
      this.db = db;
    });
    import("@shared/schema").then(({ messages }) => {
      this.messages = messages;
    });
  }

  async createMessage(insertMessage: InsertMessage): Promise<void> {
    if (!this.db || !this.messages) {
      const { db } = await import("./db");
      const { messages } = await import("@shared/schema");
      this.db = db;
      this.messages = messages;
    }
    await this.db.insert(this.messages).values(insertMessage);
  }
}

// Use in-memory storage if no DATABASE_URL is set
export const storage: IStorage = process.env.DATABASE_URL 
  ? new DatabaseStorage() 
  : new MemoryStorage();
