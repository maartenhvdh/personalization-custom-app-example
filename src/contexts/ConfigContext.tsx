import { createContext, type ReactNode, useContext } from "react";

interface AppConfigValues {
  readonly managementApiKey?: string;
  readonly aiWorkflowCodename?: string;
  readonly aiWorkflowStepCodename?: string;
}

const ConfigContext = createContext<AppConfigValues>({});

interface ConfigProviderProps {
  readonly children: ReactNode;
  readonly value: AppConfigValues;
}

export const ConfigProvider = ({ children, value }: ConfigProviderProps) => (
  <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
);

export const useConfig = (): AppConfigValues => useContext(ConfigContext);
