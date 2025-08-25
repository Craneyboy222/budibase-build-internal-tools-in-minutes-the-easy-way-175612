export interface User {
  id: string;
  username: string;
  role: string;
}

export interface Application {
  id: string;
  name: string;
  components: Component[];
}

export interface Component {
  id: string;
  type: string;
  properties: Record<string, any>;
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  name: string;
}

export interface Workflow {
  id: string;
  name: string;
  triggers: Trigger[];
}

export interface Trigger {
  id: string;
  event: string;
}

export interface Integration {
  id: string;
  apiEndpoint: string;
}