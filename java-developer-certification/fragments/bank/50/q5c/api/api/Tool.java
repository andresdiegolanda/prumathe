package api;

import java.util.ServiceLoader;

public interface Tool {
  static boolean any() {
    return ServiceLoader.load(Tool.class)
        .findFirst().isPresent();
  }
}
