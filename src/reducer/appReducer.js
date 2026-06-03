export const initialState = {
  authUser: null,
  token: "",
  students: [],
  companies: [],
  drives: [],
  applications: [],
  interviews: [],
  filters: {},
  analytics: {},
};

export default function appReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        authUser: action.payload.user,
        token: action.payload.token,
      };

    case "LOGOUT":
      return initialState;

    default:
      return state;
  }
}