// Builds the Firefox and Edge packages from the same source files as the Chrome version.
// Output: dist/firefox/ (load it in Firefox) and dist/Viburency-<version>-firefox.zip (upload it to AMO).
// Edge runs the Chrome files unchanged: dist/Viburency-<version>-edge.zip (upload it to Partner Center).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const ROOT = path.resolve(__dirname, '..');
// Everything that ships in the extension, apart from manifest.json
const SOURCES = ['background.js', 'content.js', 'content.css', 'icons', 'popup', 'shared'];
const GECKO = {
  id: 'viburency@wisekhan', // must never change once published on AMO
  strict_min_version: '140.0',
  data_collection_permissions: { required: ['none'] }
};

function listFiles(root, entry) {
  if (!fs.statSync(path.join(root, entry)).isDirectory()) return [entry];
  return fs.readdirSync(path.join(root, entry)).sort().flatMap(name => listFiles(root, `${entry}/${name}`));
}

// Firefox runs the background as an event page, so the files service_worker would import are listed instead
function firefoxManifest(manifest, backgroundSource) {
  const worker = manifest.background.service_worker;
  const imports = [...backgroundSource.matchAll(/importScripts\(([^)]*)\)/g)]
    .flatMap(call => [...call[1].matchAll(/['"]([^'"]+)['"]/g)].map(match => match[1]));
  return {
    ...manifest,
    background: { scripts: [...imports, worker] },
    browser_specific_settings: { gecko: GECKO }
  };
}

function referencedFiles(manifest) {
  return [
    ...Object.values(manifest.icons || {}),
    ...Object.values(manifest.action?.default_icon || {}),
    manifest.action?.default_popup,
    ...manifest.background.scripts,
    ...(manifest.content_scripts || []).flatMap(script => [...(script.js || []), ...(script.css || [])])
  ].filter(Boolean);
}

// Minimal zip writer, so the build needs no dependencies
function zip(files) {
  const parts = [];
  const directory = [];
  let offset = 0;
  for (const { name, data } of files) {
    const nameBytes = Buffer.from(name);
    const packed = zlib.deflateRawSync(data);
    const shared = Buffer.alloc(26);
    shared.writeUInt16LE(20, 0);
    shared.writeUInt16LE(0x0800, 2); // UTF-8 names
    shared.writeUInt16LE(8, 4); // deflate
    shared.writeUInt32LE(0x00210000, 6); // fixed date keeps builds reproducible
    shared.writeUInt32LE(zlib.crc32(data), 10);
    shared.writeUInt32LE(packed.length, 14);
    shared.writeUInt32LE(data.length, 18);
    shared.writeUInt16LE(nameBytes.length, 22);
    const local = Buffer.concat([Buffer.from('PK\x03\x04'), shared, nameBytes, packed]);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(offset, 10);
    directory.push(Buffer.concat([Buffer.from('PK\x01\x02'), Buffer.from([20, 0]), shared, tail, nameBytes]));
    parts.push(local);
    offset += local.length;
  }
  const central = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(central.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, central, end]);
}

function build(outDir = path.join(ROOT, 'dist')) {
  const read = name => fs.readFileSync(path.join(ROOT, name));
  const manifest = firefoxManifest(JSON.parse(read('manifest.json')), read('background.js').toString());
  const names = SOURCES.flatMap(entry => listFiles(ROOT, entry));
  const missing = referencedFiles(manifest).filter(name => !names.includes(name));
  if (missing.length) throw new Error(`Add these files to SOURCES in scripts/build-firefox.cjs: ${missing.join(', ')}`);

  const files = [
    { name: 'manifest.json', data: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`) },
    ...names.map(name => ({ name, data: read(name) }))
  ];
  const folder = path.join(outDir, 'firefox');
  fs.rmSync(folder, { recursive: true, force: true });
  for (const { name, data } of files) {
    fs.mkdirSync(path.dirname(path.join(folder, name)), { recursive: true });
    fs.writeFileSync(path.join(folder, name), data);
  }
  // Edge first: the Firefox zip can be locked while Firefox has it open
  const edgeArchive = path.join(outDir, `Viburency-${manifest.version}-edge.zip`);
  fs.writeFileSync(edgeArchive, zip([{ name: 'manifest.json', data: read('manifest.json') }, ...files.slice(1)]));
  const archive = path.join(outDir, `Viburency-${manifest.version}-firefox.zip`);
  try {
    fs.writeFileSync(archive, zip(files));
  } catch (error) {
    throw new Error(`Could not write ${archive}. Close the program using it (often Firefox) and build again. ${error.code}`);
  }
  return { folder, archive, edgeArchive, manifest };
}

module.exports = { build };

if (require.main === module) {
  const { folder, archive, edgeArchive } = build();
  console.log(`Built ${[folder, archive, edgeArchive].map(item => path.relative(ROOT, item)).join(', ')}`);
}
