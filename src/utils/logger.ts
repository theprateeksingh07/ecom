export function logInfo(message: string, meta?: Record<string, any>) {
  console.log(JSON.stringify({ level: 'INFO', timestamp: new Date().toISOString(), message, ...meta }));
}

export function logError(message: string, error?: any) {
  console.error(JSON.stringify({ level: 'ERROR', timestamp: new Date().toISOString(), message, error: error?.message || error }));
}
