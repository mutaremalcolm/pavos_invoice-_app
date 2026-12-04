export function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // QueryClientProvider and other application providers
    <>{children}</>
  );
}