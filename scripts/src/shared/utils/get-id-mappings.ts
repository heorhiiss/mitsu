import animeMapping from "../../../mapping.json";
import { ProviderIdMap } from "../types/general";

export const getIdMappings = (knownMapping: ProviderIdMap) => {
  const foundMapping = animeMapping.find((item) =>
    Object.keys(knownMapping).some(
      (key) => knownMapping[key as keyof ProviderIdMap]?.toString() === item[key]?.toString()
    )
  );

  if (!foundMapping) return knownMapping;

  const filteredMapping = Object.keys(foundMapping).reduce(
    (acc, curr) => (foundMapping[curr] ? { ...acc, [curr]: foundMapping[curr] } : acc),
    knownMapping
  );

  return filteredMapping;
};
