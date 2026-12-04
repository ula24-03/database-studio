/** Return the export choices in the same order as the displayed SQL statements. */
export function resultChoices(sets) {
    return sets.map((set, index) => ({
        value: String(index),
        label: `Result ${index + 1} · ${set.values.length} rows`
    }));
}

export function exportSet(sets, choice) {
    return sets[Number(choice)];
}
