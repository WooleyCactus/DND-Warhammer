// Makes the small WebP copies of the app's pictures, one picture per call (see supabase/small_pictures.sql).
// It takes no input: it can only copy pictures that have no up-to-date copy yet, so calling it again does no harm.
// The GM screen calls it when small_pictures() says new pictures are waiting (pics.js). Deploy with verify_jwt = false.
// Reply: { done: "bucket/file" }, { done: null } when nothing is waiting, or { error, file } with status 500.
import { ImageMagick, initializeImageMagick, MagickFormat, MagickGeometry } from "npm:@imagemagick/magick-wasm@0.0.47";
import { createClient } from "npm:@supabase/supabase-js@2.117.3";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST, OPTIONS" };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "content-type": "application/json" } });
const wasm = await Deno.readFile(new URL("x86/magick.wasm", import.meta.resolve("npm:@imagemagick/magick-wasm@0.0.47")));
await initializeImageMagick(wasm);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return reply({ error: "POST only" }, 405);
  const { data, error } = await db.rpc("small_pictures_todo", { p_limit: 1 });
  if (error) return reply({ error: error.message }, 500);
  if (!data.length) return reply({ done: null });
  const { bucket, name } = data[0], file = `${bucket}/${name}`;
  try {
    const got = await db.storage.from(bucket).download(name);
    if (got.error) throw got.error;
    const raw = new Uint8Array(await got.data.arrayBuffer());
    // Item art is only 768x512 and is drawn large on the sheets, so it keeps its size; faces are cut down to 512 wide.
    const small = ImageMagick.read(raw, (img) => {
      if (bucket !== "item-images" && (img.width > 512 || img.height > 768)) img.resize(new MagickGeometry(512, 768));
      img.strip();
      img.quality = 82;
      return img.write(MagickFormat.WebP, (d) => new Uint8Array(d));
    });
    const put = await db.storage.from(bucket).upload(`s/${name}.webp`, small, { contentType: "image/webp", upsert: true, cacheControl: "31536000" });
    if (put.error) throw put.error;
    return reply({ done: file, from: raw.length, to: small.length });
  } catch (e) {
    return reply({ error: String((e as Error).message || e), file }, 500);
  }
});
