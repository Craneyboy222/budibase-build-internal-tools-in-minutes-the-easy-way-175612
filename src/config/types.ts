/* TypeScript types */
export type User = {
  id: string;
  username: string;
  email: string;
  role: Role;
};

export type Role = {
  id: string;
  name: string;
  permissions: Permission[];
};

export type Permission = {
  id: string;
  name: string;
};

export type Application = {
  id: string;
  name: string;
  components: Component[];
  templates: Template[];
};

export type Component = {
  id: string;
  type: string;
  properties: Record<string, any>;
};

export type Template = {
  id: string;
  name: string;
  structure: Record<string, any>;
};