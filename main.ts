#!/usr/bin/env node
// Text bounty entry: the whole deliverable is the one line below.
import * as fs from "node:fs";

const LINE = "SPF 50. One coat and the sun stops being your landlord: you walk out at noon, queue for bread like everyone else, and nobody checks your reflection.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
