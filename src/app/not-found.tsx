import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-7xl font-semibold text-cafe-caramel">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">This page went for a coffee break.</h1>
      <Link href="/" className="mt-8 rounded-full bg-cafe-espresso px-6 py-3 font-semibold text-cafe-crema">
        Back to the café
      </Link>
    </div>
  );
}
