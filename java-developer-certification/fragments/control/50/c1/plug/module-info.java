module plug {
  requires api;
  provides api.Job with plug.Print;
}
