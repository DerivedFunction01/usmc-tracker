declare module "virtual:pack-documents" {
  const data: Record<
    string,
    { manuals: unknown[]; texts: Record<string, string>; lazy?: boolean }
  >;
  export default data;
}
