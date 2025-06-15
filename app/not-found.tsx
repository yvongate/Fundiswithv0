import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">404 - Page non trouvée</h2>
      <p className="mb-4">Désolé, la page que vous recherchez n'existe pas.</p>
      <Link href="/" className="text-blue-500 hover:text-blue-700 underline">
        Retour à l'accueil
      </Link>
    </div>
  );
}
