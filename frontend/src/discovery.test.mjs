import test from "node:test";
import assert from "node:assert/strict";
import { discoverEntities, KEYS } from "./discovery.js";

function hassFixture() {
  const entities = {
    "sensor.rauchgas": {
      entity_id: "sensor.rauchgas",
      platform: "flueguard",
      config_entry_id: "entry1",
      translation_key: "temperature",
    },
    "sensor.phase": {
      entity_id: "sensor.phase",
      platform: "flueguard",
      config_entry_id: "entry1",
      translation_key: "phase",
    },
    "binary_sensor.active": {
      entity_id: "binary_sensor.active",
      platform: "flueguard",
      config_entry_id: "entry1",
      translation_key: "burn_active",
    },
    "fan.stove": {
      entity_id: "fan.stove",
      platform: "flueguard",
      config_entry_id: "entry1",
      translation_key: "stove_fan",
    },
    "sensor.other_rauchgas": {
      entity_id: "sensor.other_rauchgas",
      platform: "flueguard",
      config_entry_id: "entry2",
      translation_key: "temperature",
    },
  };
  const states = Object.fromEntries(
    Object.keys(entities).map((id) => [id, { entity_id: id, state: "20" }])
  );
  states["fan.custom"] = { entity_id: "fan.custom", state: "off" };
  return { entities, states };
}

test("partial manual entity overrides keep auto-discovered entities", () => {
  const hass = hassFixture();
  const result = discoverEntities(hass, { entities: { stove_fan: "fan.custom" } });
  assert.equal(result.temperature, "sensor.rauchgas");
  assert.equal(result.phase, "sensor.phase");
  assert.equal(result.stove_fan, "fan.custom");
});

test("empty manual entities object falls back to auto discovery", () => {
  const hass = hassFixture();
  const result = discoverEntities(hass, { entities: {} });
  assert.equal(result.temperature, "sensor.rauchgas");
  assert.equal(Object.keys(result).length, Object.keys(KEYS).length);
});

test("config.entity selects the matching integration instance", () => {
  const hass = hassFixture();
  const result = discoverEntities(hass, { entity: "sensor.other_rauchgas" });
  assert.equal(result.temperature, "sensor.other_rauchgas");
});

test("invalid explicit entities are ignored", () => {
  const hass = hassFixture();
  const result = discoverEntities(hass, {
    entities: { phase: "sensor.does_not_exist", temperature: "  sensor.rauchgas  " },
  });
  assert.equal(result.temperature, "sensor.rauchgas");
  assert.equal(result.phase, "sensor.phase");
});
