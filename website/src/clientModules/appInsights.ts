import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import siteConfig from '@generated/docusaurus.config';

// Cookieless page-view tracking (no consent banner needed for these cookies).
// Used only to report reach (views) for MVP activity entries.
let initialised = false;

async function init(): Promise<void> {
  const connectionString = siteConfig.customFields?.appInsightsConnectionString as string | undefined;
  if (!connectionString || initialised) return;
  initialised = true;

  const { ApplicationInsights } = await import('@microsoft/applicationinsights-web');
  const ai = new ApplicationInsights({
    config: {
      connectionString,
      disableCookiesUsage: true,
      enableAutoRouteTracking: false, // page views are tracked on route update below
      disableFetchTracking: true,
      disableAjaxTracking: true,
    },
  });
  ai.loadAppInsights();
  (window as unknown as { __appInsights?: typeof ai }).__appInsights = ai;
}

export function onRouteDidUpdate({ location, previousLocation }: { location: Location; previousLocation: Location | null }): void {
  if (!ExecutionEnvironment.canUseDOM) return;
  if (previousLocation && location.pathname === previousLocation.pathname) return;
  void init().then(() => {
    const ai = (window as unknown as { __appInsights?: { trackPageView: (p: { name: string; uri: string }) => void } }).__appInsights;
    ai?.trackPageView({ name: document.title, uri: location.pathname });
  });
}
