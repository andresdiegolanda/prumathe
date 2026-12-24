package app;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var f = lib.Box.class
        .getDeclaredField("size");
    f.setAccessible(true);
  }
}
