import { createValidatorDirective } from '@redwoodjs/graphql-server';

export const schema = gql`
  directive @skipAuth on FIELD_DEFINITION
`;

export default createValidatorDirective(schema, () => {});
