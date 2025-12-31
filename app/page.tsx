import Link from "next/link";
import ThemeToggle from "./components/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-purple-100 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
                <span className="text-xl font-bold text-white">F</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                FlairAI
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/create-flyer"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Créer un Flyer
              </Link>
              <Link
                href="/photo-editor"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Retouche Photo
              </Link>
              <ThemeToggle />
              <button className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 text-sm font-semibold text-white transition-transform hover:scale-105">
                Commencer
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700 w-fit dark:bg-purple-900/30 dark:text-purple-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500"></span>
              </span>
              Propulsé par Gemini AI
            </div>
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-gray-900 lg:text-6xl dark:text-white">
              Créez des flyers{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                époustouflants
              </span>{" "}
              en quelques secondes
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-gray-600 dark:text-gray-300">
              FlairAI combine la puissance de l'intelligence artificielle avec un éditeur de retouche photo professionnel.
              Générez des designs uniques et personnalisez-les à la perfection.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/create-flyer"
                className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Créer Maintenant
              </Link>
              <Link
                href="#features"
                className="flex items-center justify-center gap-2 rounded-lg border-2 border-purple-200 bg-white px-8 py-4 text-lg font-semibold text-purple-700 transition-colors hover:bg-purple-50 dark:border-purple-800 dark:bg-gray-800 dark:text-purple-400 dark:hover:bg-gray-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Voir la Démo
              </Link>
            </div>
          </div>

          {/* Preview Cards */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 blur-3xl"></div>
            <div className="relative grid gap-4">
              <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-800">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-purple-600">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Générateur de Flyers IA</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Designs professionnels instantanés</p>
                  </div>
                </div>
                <div className="h-48 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30"></div>
              </div>

              <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-800">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-pink-600">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Retouche Photo IA</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Éditeur professionnel intégré</p>
                  </div>
                </div>
                <div className="h-48 rounded-lg bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
              Tout ce dont vous avez besoin pour créer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Des outils professionnels alimentés par l'IA Gemini
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                <svg className="h-7 w-7 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Génération Rapide</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Créez des flyers professionnels en quelques secondes grâce à Gemini AI
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-pink-100 dark:bg-pink-900/30">
                <svg className="h-7 w-7 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Retouche Photo IA</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Éditeur complet avec suppression d'arrière-plan, filtres et amélioration IA
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                <svg className="h-7 w-7 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Styles Multiples</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Choisissez parmi 6 styles: Modern, Minimal, Vibrant, Professional, Creative, Elegant
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-pink-100 dark:bg-pink-900/30">
                <svg className="h-7 w-7 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Formats Multiples</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Export en différents formats et ratios: carré, portrait, paysage
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                <svg className="h-7 w-7 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Personnalisation Totale</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ajustez chaque élément: couleurs, textes, images, mise en page
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-pink-100 dark:bg-pink-900/30">
                <svg className="h-7 w-7 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Rapide & Efficace</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Générez des designs professionnels en moins de 30 secondes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-4xl font-bold text-white">
            Prêt à créer votre premier flyer ?
          </h2>
          <p className="mb-8 text-xl text-purple-100">
            Rejoignez des milliers d'utilisateurs qui créent des designs incroyables avec FlairAI
          </p>
          <Link
            href="/create-flyer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-purple-600 shadow-lg transition-transform hover:scale-105"
          >
            Commencer Gratuitement
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
                  <span className="text-xl font-bold text-white">F</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  FlairAI
                </span>
              </div>
              <p className="mb-4 text-gray-600 dark:text-gray-400">
                Créez des flyers professionnels et retouchez vos photos avec l'intelligence artificielle Gemini.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                © 2025 FlairAI. Tous droits réservés.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-gray-900 dark:text-white">Produit</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link href="/create-flyer" className="hover:text-purple-600 dark:hover:text-purple-400">Créer un Flyer</Link></li>
                <li><Link href="/photo-editor" className="hover:text-purple-600 dark:hover:text-purple-400">Retouche Photo</Link></li>
                <li><Link href="/templates" className="hover:text-purple-600 dark:hover:text-purple-400">Templates</Link></li>
                <li><Link href="/pricing" className="hover:text-purple-600 dark:hover:text-purple-400">Tarifs</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-gray-900 dark:text-white">Ressources</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link href="/docs" className="hover:text-purple-600 dark:hover:text-purple-400">Documentation</Link></li>
                <li><Link href="/blog" className="hover:text-purple-600 dark:hover:text-purple-400">Blog</Link></li>
                <li><Link href="/support" className="hover:text-purple-600 dark:hover:text-purple-400">Support</Link></li>
                <li><Link href="/contact" className="hover:text-purple-600 dark:hover:text-purple-400">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
