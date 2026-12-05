import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export default function Panel({ children }: Props) {
  return (
    <article className="rounded-lg border border-gray-400 bg-white p-6">
      {children}
    </article>
  );
}
