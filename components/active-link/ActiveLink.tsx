'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Props {
  path: string;
  label: string;
}
export const ActiveLink = ({ path, label }: Props) => {
  const pathName = usePathname();
  return (
    <Link
      key={path}
      href={path}
      className={`transition-all mr-2${
        pathName === path ? ' text-sky-400' : ''
      }`}
    >
      {label}
    </Link>
  );
};
