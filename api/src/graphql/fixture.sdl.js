export const schema = gql`
  type Query {
    fixtureMessage: String! @skipAuth
  }
  type Mutation {
    setFixtureMessage(message: String!): String! @skipAuth
  }
`;
