import { getSession } from "./getSession";
import { UnauthorizedError } from "./errors";

export async function requireUser() {
  const session = await getSession();

  if (!session) {
    throw new UnauthorizedError();
  }

  return session.user;
}
