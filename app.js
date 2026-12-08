import WebBluetoothReceiptPrinter from 'https://cdn.jsdelivr.net/npm/@point-of-sale/webbluetooth-receipt-printer@latest/dist/webbluetooth-receipt-printer.esm.js';
import ReceiptPrinterEncoder from 'https://cdn.jsdelivr.net/npm/@point-of-sale/receipt-printer-encoder@latest/dist/receipt-printer-encoder.esm.js';

const btnPrint = document.getElementById('btnPrint');
const statusDiv = document.getElementById('status');

btnPrint.addEventListener('click', async () => {
  try {
    statusDiv.innerText = 'Mencari printer Bluetooth...';
    btnPrint.disabled = true;

    const printer = new WebBluetoothReceiptPrinter();

    // Minta izin & hubungkan ke printer IW-J200
    await printer.connect();
    statusDiv.innerText = 'Terhubung! Menyiapkan data cetak...';

    const encoder = new ReceiptPrinterEncoder({
      language: 'esc-pos',
      width: 32
    });

    const command = encoder
      .initialize()
      .align('center')
      .line('TOKO SERBA ADA')
      .line('Jl. Contoh No. 123')
      .line('--------------------------------')
      .align('left')
      .line('Item A              x1  Rp 10.000')
      .line('Item B              x2  Rp 20.000')
      .line('--------------------------------')
      .align('right')
      .bold(true)
      .line('TOTAL: Rp 30.000')
      .bold(false)
      .line('--------------------------------')
      .align('center')
      .line('Terima Kasih!')
      .line('Selamat Belanja Kembali')
      .newline()
      .newline()
      .newline()
      .encode();

    await printer.print(command);
    statusDiv.innerText = 'Berhasil mencetak!';

    await printer.disconnect();

  } catch (error) {
    console.error(error);
    statusDiv.innerText = 'Gagal: ' + error.message;
  } finally {
    btnPrint.disabled = false;
  }
});
