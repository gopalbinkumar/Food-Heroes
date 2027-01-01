# Struktur halaman

- `roles/customer/pages/CustomerApp.tsx`: katalog, keranjang, riwayat, dan alur pembeli sementara.
- `roles/customer/pages/payment/CheckoutPage.tsx`: checkout COD atau transfer manual.
- `roles/admin/pages/AdminDashboard.tsx`: pintu masuk panel admin toko.
- `roles/superadmin/pages/SuperAdminDashboard.tsx`: pintu masuk panel superadmin.
- `shared/auth/`: halaman login dan register.
- `shared/dashboard/`: tampilan dashboard dan data dummy yang masih dipakai bersama oleh kedua panel.
- `App.tsx`: navigasi peran dan akses demo.

Katalog customer terbuka langsung di `/` tanpa login. Login/register muncul saat customer hendak membuat pesanan atau melihat riwayat. URL demo dashboard admin: `/#/admin` dan `/#/superadmin`; keduanya sengaja dapat dibuka tanpa login selama tahap desain. Sebelum terhubung ke database dan digunakan secara nyata, ganti navigasi demo dengan autentikasi dan pemeriksaan izin di backend.
