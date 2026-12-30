import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import bcrypt from 'bcrypt';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  //publisher
  const publishers = [
    {
      name: 'Penerbit Aksara Nusantara',
      fullAddress: 'Jl. Sudirman No. 45, Jakarta Pusat',
    },
    {
      name: 'Cakrawala Ilmu Press',
      fullAddress: 'Jl. Diponegoro No. 112, Bandung',
    },
    {
      name: 'Lentera Pustaka',
      fullAddress: 'Jl. Malioboro No. 88, Yogyakarta',
    },
    { name: 'Media Kata Utama', fullAddress: 'Jl. Tunjungan No. 23, Surabaya' },
    { name: 'Bumi Literasi', fullAddress: 'Jl. Pemuda No. 67, Semarang' },
    {
      name: 'Sinar Buku Mandiri',
      fullAddress: 'Jl. Gajah Mada No. 19, Denpasar',
    },
    { name: 'Graha Cendekia', fullAddress: 'Jl. Asia Afrika No. 154, Medan' },
    {
      name: 'Jendela Masa Depan',
      fullAddress: 'Jl. Ahmad Yani No. 31, Makassar',
    },
    { name: 'Pustaka Pelangi Jaya', fullAddress: 'Jl. Veteran No. 78, Malang' },
    { name: 'Karya Aksara Sejahtera', fullAddress: 'Jl. Merdeka No. 9, Bogor' },
  ];

  await prisma.publishers.createMany({
    data: publishers,
  });

  // writters
  const authors = [
    { fullname: 'Rina Kusuma' },
    { fullname: 'Budi Santoso' },
    { fullname: 'Dewi Lestari' },
    { fullname: 'Agus Pratama' },
    { fullname: 'Siti Rahmawati' },
    { fullname: 'Hendra Wijaya' },
    { fullname: 'Nadia Putri' },
    { fullname: 'Fajar Nugroho' },
    { fullname: 'Ayu Permata' },
    { fullname: 'Dian Setiawan' },
  ];

  await prisma.writers.createMany({
    data: authors,
  });
  //admin

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      name: 'administrator',
      password: hashedPassword,
    },
  });

  console.log('admin seeded');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.log(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
