
const componentCache = new Map();
const initializedComponents = new WeakSet();

async function fetchComponent(url) {
  if (!componentCache.has(url)) {
    const request = fetch(url).then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Failed to load component "${url}": HTTP ${response.status}`
        );
      }

      return response.text();
    });

    componentCache.set(url, request);
  }

  return componentCache.get(url);
}

async function loadComponent(target) {
  const url = target.dataset.component;

  try {
    const html = await fetchComponent(url);

    const template = document.createElement("template");
    template.innerHTML = html;

    target.replaceWith(template.content);

    return { status: "fulfilled", url };
  } catch (error) {
    console.error(`Component loading failed: ${url}`, error);

    target.dataset.componentError = "true";

    return { status: "rejected", url, reason: error };
  }
}

async function loadComponents(container = document) {
  const targets = [
    ...container.querySelectorAll("[data-component]")
  ].filter((target) => !initializedComponents.has(target));

  targets.forEach((target) => initializedComponents.add(target));

  const results = await Promise.allSettled(
    targets.map(loadComponent)
  );

  // Load nested components after their parent fragments are inserted.
  const nestedTargets = container.querySelectorAll("[data-component]");

  if (nestedTargets.length > 0) {
    const nestedResults = await loadComponents(container);
    return [...results, ...nestedResults];
  }

  return results;
}

export { loadComponents };
