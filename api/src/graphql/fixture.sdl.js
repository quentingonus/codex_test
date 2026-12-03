export const schema = gql`
  type Query {
    fixtureMessage: String! @skipAuth
  }
`;
