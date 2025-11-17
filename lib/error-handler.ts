export class AuthError extends Error {
  constructor(message: string, public statusCode: number = 400) {
    super(message)
    this.name = 'AuthError'
  }
}

export function handleAuthError(error: unknown): { message: string; statusCode: number } {
  if (error instanceof AuthError) {
    return { message: error.message, statusCode: error.statusCode }
  }

  if (error instanceof Error) {
    return { message: error.message, statusCode: 500 }
  }

  return { message: 'An unexpected error occurred', statusCode: 500 }
}
