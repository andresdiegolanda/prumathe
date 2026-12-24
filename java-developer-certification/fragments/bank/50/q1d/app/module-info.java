module app {
  requires api;
  opens app to api, plug;
}
