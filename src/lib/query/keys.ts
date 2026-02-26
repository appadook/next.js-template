export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const
  },
  todos: {
    all: ["todos"] as const,
    list: () => ["todos", "list"] as const
  }
};
