import Joi from 'joi';

export const validateUser = (userData: any) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(8).required(),
    email: Joi.string().email().required()
  });
  return schema.validate(userData);
};

export const validateApplication = (appData: any) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    components: Joi.array().items(Joi.string()).required()
  });
  return schema.validate(appData);
};
