const MIN_OWNER_PASSWORD_LENGTH = 32;

export function ownerPassword(): string | null {
  const password = process.env.OWNER_PASSWORD;
  return password && password.length >= MIN_OWNER_PASSWORD_LENGTH ? password : null;
}
