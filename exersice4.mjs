const state = {
  search: "",
  sortBy: "name",
  minCompletion: 0
};
export function filterByCompletion(users, min) {
  return users.filter(
    user => user.completionRate >= min
  );
}
<select id="completionFilter">
  <option value="0">All Users</option>
  <option value="25">25%+</option>
  <option value="50">50%+</option>
  <option value="75">75%+</option>
  <option value="100">100%</option>
</select>
completionFilter.addEventListener("change", e => {
  state.minCompletion = Number(e.target.value);
  refresh();
});
function refresh() {
  let result = searchUsers(users, state.search);

  result = filterByCompletion(
    result,
    state.minCompletion
  );

  result = sortUsers(
    result,
    state.sortBy
  );

  renderUsers(result);
}

completionFilter.addEventListener(...)
renderUsers(...)