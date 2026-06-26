export interface JWT_PAYLOAD{
  "name": string,
  'email':string,
  'token-type':string,
  "k-admin": boolean,
    "x-hasura-default-role": string,
    "x-hasura-allowed-roles": string[],
    "x-hasura-user-id": string,
}