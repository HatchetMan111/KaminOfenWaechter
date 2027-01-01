// Findet alle Entitäten einer KaminOfenWaechter-Instanz automatisch.
//
// Primär: Entity-Registry (hass.entities) nach platform === "flueguard"
// filtern und über translation_key zuordnen. Fallback: die vom Nutzer in der
// Card-Konfig angegebene Temperatur-Entität.

export const KEYS = {
  temperature: "sensor",
  rate_of_change: "sensor",
  phase: "sensor",
  recommendation: "sensor",
  burn_duration: "sensor",
  peak_temperature: "sensor",
  burn_active: "binary_sensor",
  overtemperature: "binary_sensor",
  stove_fan: "fan",
};

export function emptyEntities() {
  return Object.fromEntries(Object.keys(KEYS).map((k) => [k, null]));
}

export function discoverEntities(hass, config = {}) {
  const found = emptyEntities();
  const configured =
    config.entities &&
    typeof config.entities === "object" &&
    !Array.isArray(config.entities)
      ? config.entities
      : {};

  // Einzelne explizite Entities überschreiben nur ihre jeweilige Entität;
  // die übrigen werden weiterhin automatisch erkannt.
  const explicit = {};
  for (const key of Object.keys(KEYS)) {
    const entityId =
      typeof configured[key] === "string" ? configured[key].trim() : "";
    if (entityId && hass.states?.[entityId]) {
      explicit[key] = entityId;
    }
  }

  const groups = {};
  for (const [entityId, registration] of Object.entries(hass.entities || {})) {
    if (registration?.platform !== "flueguard") continue;
    const key = registration.translation_key;
    if (!key || !(key in KEYS)) continue;
    if (KEYS[key] !== entityId.split(".")[0]) continue;
    const groupId = registration.config_entry_id || "_";
    (groups[groupId] ||= {})[key] = entityId;
  }

  const anchor =
    config.entity ||
    explicit.temperature ||
    explicit.phase ||
    explicit.burn_active ||
    Object.values(explicit)[0];

  let best = null;
  for (const group of Object.values(groups)) {
    if (anchor && Object.values(group).includes(anchor)) {
      best = group;
      break;
    }
    if (!best || Object.keys(group).length > Object.keys(best).length) {
      best = group;
    }
  }

  return { ...found, ...(best || {}), ...explicit };
}

// Welche flueguard-Instanzen existieren (für den Editor)?
export function discoverInstances(hass) {
  const instances = {};
  for (const [entityId, registration] of Object.entries(hass.entities || {})) {
    if (registration?.platform !== "flueguard") continue;
    const key = registration.translation_key;
    if (key === "temperature" || key === "burn_active") {
      instances[registration.config_entry_id || entityId] = entityId;
    }
  }
  return Object.entries(instances);
}
