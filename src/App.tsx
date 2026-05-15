import { PersonalizationPanel } from "./components/PersonalizationPanel/PersonalizationPanel.tsx";
import { ConfigProvider } from "./contexts/ConfigContext.tsx";
import { useAppConfig, useAppContext } from "./contexts/AppContext.tsx";

const App = () => {
  const context = useAppContext();
  const appConfig = useAppConfig() as Record<string, string> | undefined;

  return (
    <ConfigProvider
      value={{
        managementApiKey: appConfig?.["managementApiKey"],
        aiWorkflowCodename: appConfig?.["aiWorkflowCodename"],
        aiWorkflowStepCodename: appConfig?.["aiWorkflowStepCodename"],
      }}
    >
      <PersonalizationPanel
        environmentId={context.environmentId}
        itemId={context.contentItemId}
        languageId={context.languageId}
      />
    </ConfigProvider>
  );
};

export default App;
