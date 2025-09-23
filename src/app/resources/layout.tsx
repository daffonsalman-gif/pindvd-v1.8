import { ResourcesHeader } from '@/components/layout/resources-header';

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <ResourcesHeader />
      <main>{children}</main>
    </div>
  );
}