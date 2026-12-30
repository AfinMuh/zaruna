'use strict';
(() => {
  const A = window.ZARUNA || {}; const $ = (s) => document.querySelector(s); const rp = (n) => `Rp\u00a0${n.toLocaleString('id-ID')}`;
  const el = (t, a = {}, ...k) => { const e = Object.assign(document.createElement(t), a); e.append(...k); return e; };
  if (A.unduh) document.querySelectorAll('[data-unduh]').forEach((a) => { a.href = A.unduh; });
  const k = []; if (A.whatsapp) k.push(el('a', { href: `https://wa.me/${A.whatsapp}?text=${encodeURIComponent('Halo, saya ingin bertanya tentang Zaruna.')}`, textContent: 'WhatsApp' })); if (A.email) k.push(el('a', { href: `mailto:${A.email}`, textContent: A.email }));
  if (k.length) { $('#kontak').append('Ada pertanyaan? ', ...k.flatMap((x, i) => (i ? [' atau ', x] : [x]))); $('#kontak').hidden = false; }

  // Kasir mini: aturan jurnalnya sama dengan aplikasi (penjualan tunai, harga pokok keluar dari persediaan)
  const B = [['Beras Ramos 5 kg', 62000, 71000, 60], ['Minyak Goreng 2 L', 32500, 36500, 80], ['Gula Pasir 1 kg', 15200, 17500, 90], ['Telur Ayam 1 kg', 25500, 29000, 40], ['Kopi Sachet', 12500, 14500, 60], ['Teh Celup 25 pcs', 5600, 7000, 50]].map(([nama, modal, harga, stok]) => ({ nama, modal, harga, stok }));
  let isi = [1, 0, 2, 0, 0, 0];
  const tombol = B.map((b, i) => { const s = el('small'); const t = el('button', { type: 'button', onclick: () => { if (isi[i] < b.stok) isi[i]++; gambar(); } }, el('b', { textContent: b.nama }), el('span', { textContent: rp(b.harga) }), s); $('#barang').append(t); return s; });
  function gambar() {
    const jual = B.reduce((n, b, i) => n + b.harga * isi[i], 0); const modal = B.reduce((n, b, i) => n + b.modal * isi[i], 0);
    B.forEach((b, i) => { tombol[i].textContent = `Stok ${b.stok - isi[i]}`; tombol[i].parentNode.classList.toggle('ada', isi[i] > 0); });
    const baris = B.flatMap((b, i) => (isi[i] ? [el('p', {}, el('span', {}, b.nama, el('small', { textContent: `${isi[i]} x ${b.harga.toLocaleString('id-ID')}` })), el('b', { textContent: (b.harga * isi[i]).toLocaleString('id-ID') }))] : []));
    $('#struk').replaceChildren(...(baris.length ? baris : [el('p', { className: 'kosong', textContent: 'Belum ada barang. Ketuk salah satu untuk mulai.' })]), el('p', { className: 'total' }, el('span', { textContent: 'Total' }), el('b', { textContent: rp(jual) })));
    $('#jurnal').replaceChildren(...[['Kas', jual, 0], ['Penjualan', 0, jual], ['Harga Pokok Penjualan', modal, 0], ['Persediaan Barang', 0, modal], ['Jumlah', jual + modal, jual + modal]].map(([n, d, c]) => el('tr', {}, el('td', { textContent: n }), el('td', { textContent: d ? rp(d) : '' }), el('td', { textContent: c ? rp(c) : '' }))));
    $('#laba').textContent = rp(jual - modal);
  }
  $('#ulang').onclick = () => { isi = isi.map(() => 0); gambar(); }; gambar();

  // Gerak masuk. Tanpa skrip atau dengan "kurangi gerakan", semua isi langsung terlihat.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('tampil'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('section:not(.hero) h2, .judul p, .simulasi > *, .folder, .data li, .tim-t p, .hp, .lembar img, .daftar > div, .mulai li, .mulai > img, details').forEach((e) => { if (e.getBoundingClientRect().top < innerHeight) return; const i = [...e.parentNode.children].indexOf(e); e.style.transitionDelay = `${Math.min(i, 4) * 70}ms`; e.classList.add('masuk'); e.addEventListener('transitionend', () => { e.classList.remove('masuk', 'tampil'); e.style.transitionDelay = ''; }, { once: true }); o.observe(e); });
})();
