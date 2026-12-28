import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";

interface TotalRow {
    total: number;
}

function isTotalRow(value: unknown): value is TotalRow {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    if (!("total" in value)) {
        return false;
    }
    return typeof value.total === "number";
}

test("node:sqlite runs a query on an in-memory database", () => {
    const db = new DatabaseSync(":memory:");

    try {
        const row: unknown = db.prepare("SELECT 1 + 1 AS total").get();

        assert.ok(isTotalRow(row), "The row does not have the expected shape");
        assert.equal(row.total, 2);
    } finally {
        db.close();
    }
});
