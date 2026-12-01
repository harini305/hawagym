import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/logo.png" alt="Hawa Gym" />
      <h1>Halaman tidak ditemukan</h1>
      <p>Kembali ke beranda untuk melihat kelas, paket, dan cabang Hawa Gym.</p>
      <Link className="button button-pink" href="/" prefetch={false}>Kembali ke beranda</Link>
    </main>
  );
}
