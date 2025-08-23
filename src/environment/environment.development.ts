import { ENV_VARIABLES } from "./variables";

export const environment = {
  production: false,
  ...ENV_VARIABLES
};