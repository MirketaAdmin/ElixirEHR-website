let handler;
module.exports = async function (context, req) {
  handler ??= import('../lib/hit-handler.mjs').then(({ createHitHandler }) => createHitHandler());
  // Only the event name, page path, referrer domain and device class are kept (hit-handler.mjs).
  const result = await (await handler)(req.body, { headers: req.headers ?? {} });
  context.res = { status: result.status, headers: result.headers, body: result.body };
};
