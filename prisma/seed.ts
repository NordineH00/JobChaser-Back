import { PrismaClient, ApplicationStatus, EventType, EventStatus } from '@prisma/client';
import { fakerFR as faker } from '@faker-js/faker';
import * as argon2 from 'argon2';



const prisma = new PrismaClient();

async function main() {
  const users = await createUsers(5);
  const companies = await createCompanies(users, 3);
  const applications = await createApplications(users, companies, 5);
  await createEvents(users, companies, applications, 5);
}

// ======= Users =======
const createUsers = async (count: number) => {
  const users = [];
  for (let i = 0; i < count; i++) {
    const hashedPassword = await argon2.hash('Password123!');
    const user = await prisma.user.create({
      data: {
        email: faker.internet.email(),
        pseudo: faker.internet.username(),
        password: hashedPassword,
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
      },
    });
    users.push(user);
  }
  return users;
};

// ======= Companies =======
const createCompanies = async (users: any[], companiesPerUser: number) => {
  const companies = [];
  for (const user of users) {
    for (let i = 0; i < companiesPerUser; i++) {
      const address = await prisma.address.create({
        data: {
          streetName: faker.location.street(),
          zipCode: faker.location.zipCode(),
          city: faker.location.city(),
          country: faker.location.country(),
        },
      });
      const company = await prisma.company.create({
        data: {
          name: faker.company.name(),
          comment: faker.company.catchPhrase(),
          userId: user.id,
          addressId: address.id,
        },
      });
      companies.push(company);
    }
  }
  return companies;
};

// ======= Applications =======
const createApplications = async (users: any[], companies: any[], applicationsPerUser: number) => {
  const applications = [];
  for (const user of users) {
    const userCompanies = companies.filter(c => c.userId === user.id);
    for (let i = 0; i < applicationsPerUser; i++) {
      const company = faker.helpers.arrayElement(userCompanies);
      const application = await prisma.application.create({
        data: {
          jobTitle: faker.person.jobTitle(),
          appStatus: faker.helpers.arrayElement([
            ApplicationStatus.PENDING,
            ApplicationStatus.ACCEPTED,
            ApplicationStatus.REJECTED,
            ApplicationStatus.CLOSED,
          ]),
          userId: user.id,
          companyId: company.id,
          contact: faker.person.fullName(),
          email: faker.internet.email(),
          phoneNumber: faker.phone.number(),
          observation: faker.lorem.sentence(),
        },
      });
      applications.push(application);
    }
  }
  return applications;
};

// ======= Events =======
const createEvents = async (users: any[], companies: any[], applications: any[], eventsPerUser: number) => {
  for (const user of users) {
    const userCompanies = companies.filter(c => c.userId === user.id);
    const userApplications = applications.filter(a => a.userId === user.id);

    for (let i = 0; i < eventsPerUser; i++) {
      const company = faker.helpers.arrayElement(userCompanies);
      const application = faker.helpers.arrayElement([...userApplications, null]);

      const address = await prisma.address.create({
        data: {
          streetName: faker.location.street(),
          zipCode: faker.location.zipCode(),
          city: faker.location.city(),
          country: faker.location.country(),
        },
      });

      await prisma.event.create({
        data: {
          name: faker.lorem.words(3),
          eventType: faker.helpers.arrayElement([
            EventType.INTERVIEW,
            EventType.CONFERENCE,
            EventType.JOB_FAIR,
            EventType.OTHER,
          ]),
          eventStatus: faker.helpers.arrayElement([
            EventStatus.UPCOMING,
            EventStatus.DONE,
            EventStatus.FINISHED,
            EventStatus.CANCELED,
          ]),
          startTime: faker.date.soon(),
          duration: faker.number.int({ min: 30, max: 180 }),
          userId: user.id,
          companyId: company?.id,
          applicationId: application?.id,
          addressId: address.id,
          isRemote: faker.datatype.boolean(),
          meetingURL: faker.internet.url(),
          meetingSoftware: faker.helpers.arrayElement(["Zoom", "Teams", "Google Meet"]),
        },
      });
    }
  }
};

// ======= Exécution =======
main()
  .then(async () => {
    console.log('Seed terminé !');
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
