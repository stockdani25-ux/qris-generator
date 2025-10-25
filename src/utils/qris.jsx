import jsQR from 'jsqr';

// Fungsi untuk membaca QR code dari gambar
export const readQr = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            const img = new Image();

            img.onload = () => {
                // Membuat canvas untuk menggambar gambar
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");

                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);

                // Mendapatkan data gambar dari canvas
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height);
                if (code) {
                    resolve(code.data);

                } else {
                    reject("QR code not found");
                }
            };
            img.src = e.target.result;
        };
        reader.onerror = () => reject("Failed to read file");
        reader.readAsDataURL(file);
    
    })
}

// generate CRC16
    export const crc16 = (str) => {
       let crc = 0xFFFF;
         for (let i = 0; i < str.length; i++) {
                crc ^= str.charCodeAt(i) << 8;
                for (let j = 0; j < 8; j++) {
                    if (crc & 0x8000) {
                        crc = (crc << 1) ^ 0x1021;
                    } else {
                        crc = crc << 1;
                    }
                }
         }
         return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
    }

    export const generateQRIS = (qrisData, amount) => {
        // Remove old CRC
        const qrisWhitoutCrc = qrisData.substring(0, qrisData.length - 4);

        // change to dynamic
        const step1 = qrisWhitoutCrc.replace("010211", "010212");

        // split by country code
        const parts = step1.split("5802ID");
        if (parts.length !== 2) {
            throw new Error("Invalid QRIS format");
        }

        // create amount tag
        const amountStr = String(parseInt(amount));
        const lengthStr = String(amountStr.length).padStart(2, '0');
        const amountTag = "54" + lengthStr + amountStr;

        // combine all parts
        const payload = parts[0] + amountTag + "5802ID" + parts[1];

        // add new CRC
        const newCrc = crc16(payload);

        return payload + newCrc;
    }
