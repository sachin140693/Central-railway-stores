const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Create default admin user
  const passwordHash = await bcrypt.hash('admin123', 10);

  await prisma.adminUser.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash,
    },
  });

  // Seed org details
  const orgDetails = [
    {
      key: 'about',
      value:
        'The Stores Department of Central Railway is responsible for procurement, storage, and distribution of materials required for railway operations. It serves as the backbone of supply chain management for Central Railway, ensuring timely availability of critical components and materials.',
    },
    {
      key: 'jurisdiction',
      value:
        'The department has jurisdiction over all stores depots and material management units across the Central Railway zone, covering Maharashtra and parts of Madhya Pradesh and Karnataka.',
    },
    {
      key: 'mandate',
      value:
        'To procure, store, and distribute railway materials efficiently and economically while ensuring transparency, accountability, and compliance with all applicable rules and regulations.',
    },
    {
      key: 'org_chart_note',
      value:
        'The organisation is headed by the Principal Chief Materials Manager (PCMM), supported by Chief Materials Managers (CMM), Senior Divisional Materials Managers (SDMM), and Divisional Materials Managers (DMM) at various divisions.',
    },
  ];

  for (const detail of orgDetails) {
    await prisma.orgDetail.upsert({
      where: { key: detail.key },
      update: { value: detail.value },
      create: detail,
    });
  }

  // Seed sample officers
  const officers = [
    {
      name: 'Shri Rajesh Kumar',
      designation: 'Principal Chief Materials Manager',
      department: 'Stores HQ',
      phone: '022-22694001',
      email: 'pcmm@cr.railnet.gov.in',
      officeLocation: 'CST Mumbai',
      displayOrder: 1,
    },
    {
      name: 'Shri Anil Sharma',
      designation: 'Chief Materials Manager (General)',
      department: 'Stores HQ',
      phone: '022-22694010',
      email: 'cmm.gen@cr.railnet.gov.in',
      officeLocation: 'CST Mumbai',
      displayOrder: 2,
    },
    {
      name: 'Shri Pradeep Singh',
      designation: 'Chief Materials Manager (Electrical)',
      department: 'Stores HQ',
      phone: '022-22694015',
      email: 'cmm.elec@cr.railnet.gov.in',
      officeLocation: 'CST Mumbai',
      displayOrder: 3,
    },
    {
      name: 'Smt. Sunita Verma',
      designation: 'Senior Divisional Materials Manager',
      department: 'Mumbai Division',
      phone: '022-22694020',
      email: 'sdmm.mumbai@cr.railnet.gov.in',
      officeLocation: 'Mumbai CST',
      displayOrder: 4,
    },
    {
      name: 'Shri Mohan Patel',
      designation: 'Divisional Materials Manager',
      department: 'Pune Division',
      phone: '020-26050101',
      email: 'dmm.pune@cr.railnet.gov.in',
      officeLocation: 'Pune',
      displayOrder: 5,
    },
  ];

  for (const officer of officers) {
    await prisma.officer.create({ data: officer }).catch(() => {});
  }

  console.log('Seed completed successfully');
  console.log('Default admin credentials: username=admin, password=admin123');
  console.log('IMPORTANT: Change the admin password immediately after first login!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
