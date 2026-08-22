export {};

declare global {
  namespace Express {
    interface Request {
      session?: {
        jwt?: string;
      } | null;
    }
  }

  var signin: () => Promise<string[]>;
}
