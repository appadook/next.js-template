export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: "member" | "admin";
};

export type Session = {
  user: AuthUser;
};
