import { sequelize } from '../src/database';

export const setupDatabase = async () => {
  await sequelize.sync({ force: true });
};

export const teardownDatabase = async () => {
  await sequelize.close();
};