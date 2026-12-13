import jwt, { SignOptions } from 'jsonwebtoken';

export const HelperFunctions = {
  isNullOrEmptyArray,
  generateToken,
};

function isNullOrEmptyArray<T>(array: T[] | null | undefined): boolean {
  return !array || array.length === 0;
}

function generateToken(userData: any): string {
  const TOKEN_KEY = process.env.TOKEN_KEY as string;
  const expiresIn: SignOptions['expiresIn'] = (process.env.TOKEN_TIME ?? '120m') as SignOptions['expiresIn'];
  if (!TOKEN_KEY) {
    throw new Error('TOKEN_KEY error in environment variables');
  }
  return jwt.sign({ user_id: userData.user_id }, TOKEN_KEY, { expiresIn });
}
