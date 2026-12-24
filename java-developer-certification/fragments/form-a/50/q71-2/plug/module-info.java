module plug {
  requires api;
  provides api.Tool
      with plug.Saw, plug.Axe;
}
