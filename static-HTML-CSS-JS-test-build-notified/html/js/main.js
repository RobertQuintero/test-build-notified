
import { loadComponents } from "./components.js";

import { initNavigation } from "./shared/navigation.js";
import { initHero } from "./pages/overview/hero.js";
import { initAlerts } from "./shared/alerts.js";

async function initializePage() {
  const results = await loadComponents();

  const failedComponents = results.filter(
    (result) => result.status === "rejected"
  );

  if (failedComponents.length) {
    console.warn(
      `${failedComponents.length} component(s) failed to load.`
    );
  }

  const initializers = [
    ["Navigation", initNavigation],
    ["Hero", initHero],
    ["Alerts", initAlerts]
  ];

  for (const [name, initialize] of initializers) {
    try {
      initialize();
    } catch (error) {
      console.error(`${name} initialization failed:`, error);
    }
  }
}

initializePage();
