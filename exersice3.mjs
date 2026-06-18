export function summarize(users) {

  const totalPosts = users.reduce(
    (sum, user) => sum + user.postCount,
    0
  );

  const totalTodos = users.reduce(
    (sum, user) => sum + user.todoCount,
    0
  );

  const completedTodos = users.reduce(
    (sum, user) => sum + user.completedTodos,
    0
  );

  return {
    totalUsers: users.length,
    totalPosts,
    totalTodos,

    completionRate:
      totalTodos === 0
        ? 0
        : Math.round(
            (completedTodos / totalTodos) * 100
          )
  };
}
function renderStats(summary) {
  console.log("Users:", summary.totalUsers);
  console.log("Posts:", summary.totalPosts);
  console.log("Todos:", summary.totalTodos);
  console.log("Done:", summary.completionRate + "%");
}

const summary = {
  totalUsers: 10,
  totalPosts: 100,
  totalTodos: 50,
  completionRate: 80
};

renderStats(summary);