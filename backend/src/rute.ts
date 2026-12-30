/**
 * Alamat halaman seperti /riwayat, yang tidak punya file sendiri. React Router yang membacanya
 * di browser. Alamat bertitik berarti file, jadi file yang tidak ada tetap dijawab 404.
 * Aturan yang sama ditulis di vercel.json, dan test/vercel.test.ts memastikan keduanya cocok.
 */
export const ALAMAT_HALAMAN = /^\/((?!(?:api|games|assets|data)(?:\/|$))[^.]*)$/;
