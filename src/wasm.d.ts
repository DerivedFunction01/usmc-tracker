declare module "*.wasm" {
  const data: Uint8Array;
  export default data;
}
declare module "*.css" {
  const text: string;
  export default text;
}
