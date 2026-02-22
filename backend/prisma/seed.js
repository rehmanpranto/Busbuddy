import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@campusbus.edu' },
    update: {},
    create: {
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@campusbus.edu',
      phone: '+1234567890',
      password: adminPassword,
      role: 'admin',
      isVerified: true
    }
  });
  console.log('✅ Created admin user: admin@campusbus.edu (password: admin123)');

  // Create student user
  const studentPassword = await bcrypt.hash('student123', 10);
  const student = await prisma.user.upsert({
    where: { email: 'student@campusbus.edu' },
    update: {},
    create: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'student@campusbus.edu',
      phone: '+1987654321',
      password: studentPassword,
      role: 'student',
      isVerified: true
    }
  });
  console.log('✅ Created student user: student@campusbus.edu (password: student123)');

  // Create sample routes
  const route1 = await prisma.route.upsert({
    where: { routeNumber: 'R1' },
    update: {},
    create: {
      routeName: 'North Campus Route',
      routeNumber: 'R1',
      startPoint: 'Main Gate',
      endPoint: 'North Dorms',
      description: 'Connects main campus with northern residential area',
      isActive: true,
      busCapacity: 50,
      stops: [
        { name: 'Main Gate', location: 'Building A', arrivalTime: { morning: '07:00', afternoon: '12:00', evening: '17:00' } },
        { name: 'Library', location: 'Building C', arrivalTime: { morning: '07:10', afternoon: '12:10', evening: '17:10' } },
        { name: 'Science Complex', location: 'Building E', arrivalTime: { morning: '07:20', afternoon: '12:20', evening: '17:20' } },
        { name: 'North Dorms', location: 'Residence Hall', arrivalTime: { morning: '07:30', afternoon: '12:30', evening: '17:30' } }
      ],
      schedule: {
        morning: { startTime: '07:00', endTime: '09:00', frequency: 30 },
        afternoon: { startTime: '12:00', endTime: '14:00', frequency: 30 },
        evening: { startTime: '17:00', endTime: '19:00', frequency: 30 }
      }
    }
  });
  console.log('✅ Created route: North Campus Route (R1)');

  const route2 = await prisma.route.upsert({
    where: { routeNumber: 'R2' },
    update: {},
    create: {
      routeName: 'South Campus Route',
      routeNumber: 'R2',
      startPoint: 'Student Center',
      endPoint: 'South Parking',
      description: 'Connects student center with southern parking lots',
      isActive: true,
      busCapacity: 40,
      stops: [
        { name: 'Student Center', location: 'Building B', arrivalTime: { morning: '07:00', afternoon: '12:00', evening: '17:00' } },
        { name: 'Engineering Hall', location: 'Building F', arrivalTime: { morning: '07:15', afternoon: '12:15', evening: '17:15' } },
        { name: 'Sports Complex', location: 'Gymnasium', arrivalTime: { morning: '07:25', afternoon: '12:25', evening: '17:25' } },
        { name: 'South Parking', location: 'Lot P1', arrivalTime: { morning: '07:35', afternoon: '12:35', evening: '17:35' } }
      ],
      schedule: {
        morning: { startTime: '07:00', endTime: '09:00', frequency: 20 },
        afternoon: { startTime: '12:00', endTime: '14:00', frequency: 20 },
        evening: { startTime: '17:00', endTime: '19:00', frequency: 20 }
      }
    }
  });
  console.log('✅ Created route: South Campus Route (R2)');

  const route3 = await prisma.route.upsert({
    where: { routeNumber: 'R3' },
    update: {},
    create: {
      routeName: 'East Medical Route',
      routeNumber: 'R3',
      startPoint: 'Main Campus',
      endPoint: 'Medical Center',
      description: 'Connects campus with medical center and hospital',
      isActive: true,
      busCapacity: 35,
      stops: [
        { name: 'Main Campus', location: 'Plaza', arrivalTime: { morning: '08:00', afternoon: '13:00', evening: '18:00' } },
        { name: 'Research Park', location: 'Innovation Hub', arrivalTime: { morning: '08:10', afternoon: '13:10', evening: '18:10' } },
        { name: 'Medical Center', location: 'Hospital', arrivalTime: { morning: '08:25', afternoon: '13:25', evening: '18:25' } }
      ],
      schedule: {
        morning: { startTime: '08:00', endTime: '10:00', frequency: 40 },
        afternoon: { startTime: '13:00', endTime: '15:00', frequency: 40 },
        evening: { startTime: '18:00', endTime: '20:00', frequency: 40 }
      }
    }
  });
  console.log('✅ Created route: East Medical Route (R3)');

  const route4 = await prisma.route.upsert({
    where: { routeNumber: 'R4' },
    update: {},
    create: {
      routeName: 'West Express Route',
      routeNumber: 'R4',
      startPoint: 'University Station',
      endPoint: 'West Campus',
      description: 'Express route connecting metro station with west campus',
      isActive: true,
      busCapacity: 60,
      stops: [
        { name: 'University Station', location: 'Metro', arrivalTime: { morning: '07:30', afternoon: '12:30', evening: '17:30' } },
        { name: 'Business School', location: 'Building H', arrivalTime: { morning: '07:40', afternoon: '12:40', evening: '17:40' } },
        { name: 'West Campus', location: 'Plaza W', arrivalTime: { morning: '07:50', afternoon: '12:50', evening: '17:50' } }
      ],
      schedule: {
        morning: { startTime: '07:30', endTime: '09:30', frequency: 15 },
        afternoon: { startTime: '12:30', endTime: '14:30', frequency: 15 },
        evening: { startTime: '17:30', endTime: '19:30', frequency: 15 }
      }
    }
  });
  console.log('✅ Created route: West Express Route (R4)');

  console.log('\n🎉 Seeding completed successfully!');
  console.log('\n📝 Test Credentials:');
  console.log('   Admin: admin@campusbus.edu / admin123');
  console.log('   Student: student@campusbus.edu / student123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
