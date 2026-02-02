# LAPORAN PROYEK - Web3 Wallet Platform
Nama : Muhammad Avizena
Nim  : 241111101
Mata kuliah : Pemograman Web

Tanggal: 01 Febuari 2026  
Nama Proyek: Web3 Uas Wallet /  Wallet Platform  
Tujuan: Platform Wallet yang bisa dikirim, berbasis blockchain Ethereum

---

 I. RINGKASAN

Wallet Platform adalah aplikasi berbasis blockchain Ethereum (Sepolia Testnet) yang dibangun menggunakan React.js dan Ethers.js v5. Aplikasi ini memungkinkan pengguna menghubungkan wallet MetaMask, melakukan ETH ke smart contract, serta melihat saldo dan riwayat transaksi secara transparan.

---

 II. DESKRIPSI PROYEK

 2.1 Gambaran Umum
Platform ini dirancang sebagai sistem yang menggunakan Integrasi MetaMask, Validasi jaringan Sepolia, Interaksi smart contract, UI modern dan mudah dipahami, Semua transaksi donasi tercatat di blockchain dan dapat diverifikasi melalui Etherscan Sepolia.

 2.2 Tujuan Proyek
Memahami alur kerja aplikasi Web3 end-to-end, Mengimplementasikan smart contract ke frontend React, Menerapkan validasi jaringan dan wallet serta Menyajikan UI yang informatif.

---

III. FITUR UTAMA APLIKASI

3.1 Koneksi Wallet Metamask
Fungsi: Menghubungkan wallet MetaMask, Menampilkan alamat wallet aktif Menampilkan pesan error jika MetaMask belum terinstall.

3.2 ETH
Fitur: User dapat mengirim ETH ke smart contract, Transaksi diproses via MetaMask.

Validasi: Wallet harus terkoneksi, juga Network harus Sepolia.

3.3 Balance Display

Menampilkan total donasi (ETH) yang tersimpan di smart contract

Menggunakan fungsi getBalance() dari contract

Tombol refresh manual

3.4 Riwayat Transaksi (Frontend)

Implementasi:

Riwayat transaksi disimpan di localStorage

Data yang disimpan:

Tanggal transaksi

Jumlah ETH

Transaction Hash

Catatan: Riwayat ini bersifat lokal per browser, bukan data global blockchain.

IV. TEKNOLOGI YANG DIGUNAKAN
4.1 Frontend
Teknologi	Keterangan
React.js	UI Framework
Ethers.js v5	Interaksi Ethereum
JavaScript ES6	Bahasa utama
CSS3	Styling (Dark + Blue theme)
4.2 Blockchain
Komponen	Detail
Network	Ethereum Sepolia Testnet
Wallet	MetaMask
Smart Contract	Solidity
Deploy	Remix IDE

V. DESAIN & UX
5.1 Konsep UI

Tema Dark Mode (hitam & biru)

Card-based layout

Section terpisah:

Wallet Connection

Balance Display

Transaction List

5.2 Alur Penggunaan

Buka aplikasi

Klik Connect MetaMask

Pastikan network Sepolia

Lakukan ETH

Lihat saldo & riwayat transaksi

VI. PROSES PENGEMBANGAN
6.1 Smart Contract

Ditulis dan diuji di Remix IDE

Deploy ke Sepolia Testnet

ABI diexport ke frontend

6.2 Integrasi Frontend

menangani:

Provider

Signer

Instance contract

UI hanya memanggil fungsi helper

Contoh validasi network:

const network = await provider.getNetwork();
if (network.chainId !== 11155111) {
  alert("Harap gunakan jaringan Sepolia Testnet");
  return;
}

VII. PERMASALAHAN & SOLUSI
7.1 Error ABI Tidak Ditemukan

Error:

Module not found: Can't resolve '../abi/DonationsABI.json'

Penyebab:

File ABI belum ada

Path import salah

Solusi:

Pastikan file ABI.json berada di folder /src/abi

Sesuaikan path import

7.2 Network Salah (Mainnet)

Masalah: User berada di Ethereum Mainnet

Solusi:

Tambahkan validasi chainId

Tampilkan pesan error UI

VIII. KESIMPULAN

berhasil mengimplementasikan konsep dasar aplikasi Web3:

Wallet connection

Network validation

Smart contract interaction

UI modern dan terstruktur
