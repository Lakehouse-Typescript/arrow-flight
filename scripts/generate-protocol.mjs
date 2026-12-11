import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const temporaryDirectory = await mkdtemp(join(tmpdir(), "arrow-flight-proto-"));
const temporaryProtoDirectory = join(temporaryDirectory, "proto");
const generatedLicense = `/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements. See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership. The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

`;

try {
  await mkdir(temporaryProtoDirectory);
  await cp(join(root, "proto", "Flight.proto"), join(temporaryProtoDirectory, "Flight.proto"));
  const flightSql = await readFile(join(root, "proto", "FlightSql.proto"), "utf8");
  const customOption = /\nextend google\.protobuf\.MessageOptions\s*\{\s*bool experimental = 1000;\s*\}\s*$/;
  if (!customOption.test(flightSql)) {
    throw new Error("FlightSql.proto no longer has the expected custom-option declaration.");
  }
  await writeFile(
    join(temporaryProtoDirectory, "FlightSql.proto"),
    flightSql.replace(customOption, "\n"),
  );

  const result = spawnSync(
    "buffers-protocol",
    [
      "generate",
      "--proto-path",
      temporaryProtoDirectory,
      "--out-dir",
      join(root, "src", "generated"),
      "Flight.proto",
      "FlightSql.proto",
    ],
    { cwd: root, encoding: "utf8", stdio: "inherit" },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Protocol generation exited with status ${result.status}.`);

  for (const outputFile of ["Flight_pb.ts", "FlightSql_pb.ts"]) {
    const outputPath = join(root, "src", "generated", outputFile);
    const generated = await readFile(outputPath, "utf8");
    if (!generated.startsWith("/*\n * Licensed to the Apache Software Foundation")) {
      await writeFile(outputPath, `${generatedLicense}${generated}`);
    }
  }
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}
