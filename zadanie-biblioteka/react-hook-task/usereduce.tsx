function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, action.item];
    case "remove":
      return state.filter((i) => i.id !== action.id);
    default:
      return state;
  }
}
const [items, dispatch] = useReducer(reducer, []);
dispatch({ type: "add", item: { id: 1, name: "Mleko" } });
