const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey:  process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: "https://ik.imagekit.io/kyc4qorrh",
});

async function uploadFile(buffer) {
  const result = await imagekit.upload({
    file: buffer.toString("base64"),
    fileName: `image-${Date.now()}.jpg`,
  });

  return result;
}

module.exports = uploadFile;