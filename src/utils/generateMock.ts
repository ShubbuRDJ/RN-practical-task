export type MockItem = { id: string; title: string };

export function generateMock(count = 5000): MockItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    title: `Item #${i + 1}`,
  }));
}
