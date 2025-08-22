interface RequestContext {
  accessToken: string;
  tokenScopes: string[];
  tokenExp: number;
  cloudId?: string;
}
export default RequestContext;
