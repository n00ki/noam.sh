declare global {
  namespace App {
    interface PageData {
      metadata?: {
        title?: string;
        description?: string;
      };
    }
  }
}

export {};
